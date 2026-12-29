import React, { useEffect, useState } from 'react';
import { Language } from '../types';
import { LogIn, UserPlus, X } from 'lucide-react';
import { t } from '../utils/translations';
import { authClient } from '../utils/auth';

// "{terms}" / "{privacy}" in the text become links to the legal pages (opened by App from the URL hash)
const withLegalLinks = (text: string, language: Language, onClick: () => void) =>
  text.split(/(\{terms\}|\{privacy\})/).map((part, i) =>
    part === '{terms}' || part === '{privacy}' ? (
      <a key={i} href={part === '{terms}' ? '#terms' : '#privacy'} onClick={onClick} className="underline font-bold text-emerald-800 dark:text-emerald-300">
        {t(part === '{terms}' ? 'footer_terms' : 'footer_privacy', language)}
      </a>
    ) : part
  );

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

type Mode = 'sign_in' | 'sign_up';

// Better Auth reports a failed fetch with no HTTP status, or a proxy 5xx when server/ is down
const errorKey = (mode: Mode, status?: number) =>
  !status || status >= 500 ? 'auth_network_error' : mode === 'sign_in' ? 'auth_error' : 'auth_signup_error';

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, language }) => {
  const [mode, setMode] = useState<Mode>('sign_in');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsBusy(true);
    setError(null);
    try {
      const { error: err } =
        mode === 'sign_in'
          ? await authClient.signIn.email({ email, password })
          : await authClient.signUp.email({ name, email, password });
      if (err) {
        setError(t(errorKey(mode, err.status), language));
        return;
      }
      setPassword('');
      onClose();
    } catch {
      setError(t('auth_network_error', language));
    } finally {
      setIsBusy(false);
    }
  };

  const google = async () => {
    setError(null);
    try {
      // Leaves the page for Google and comes back here signed in
      const { error: err } = await authClient.signIn.social({ provider: 'google', callbackURL: window.location.href });
      if (err) setError(t(errorKey('sign_in', err.status), language));
    } catch {
      setError(t('auth_network_error', language));
    }
  };

  const inputClass =
    'w-full px-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 font-sinhala relative"
      >
        <button autoFocus onClick={onClose} aria-label={t('close', language)} className="absolute top-5 right-5 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
          <X className="w-5 h-5" />
        </button>

        <h2 id="auth-title" className="text-xl font-black text-slate-900 dark:text-white mb-4">
          {t(`auth_${mode}`, language)}
        </h2>

        <div className="grid grid-cols-2 gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl mb-5">
          {(['sign_in', 'sign_up'] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => { setMode(m); setError(null); }}
              className={`flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-bold transition-colors ${
                mode === m ? 'bg-emerald-700 text-white shadow' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {m === 'sign_in' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
              {t(`auth_${m}`, language)}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="space-y-3">
          {mode === 'sign_up' && (
            <input
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('auth_name', language)}
              aria-label={t('auth_name', language)}
              className={inputClass}
            />
          )}
          <input
            required
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('auth_email', language)}
            aria-label={t('auth_email', language)}
            className={inputClass}
          />
          <div>
            <input
              required
              type="password"
              minLength={8}
              autoComplete={mode === 'sign_in' ? 'current-password' : 'new-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t('auth_password', language)}
              aria-label={t('auth_password', language)}
              className={inputClass}
            />
            {mode === 'sign_up' && <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 px-1">{t('auth_password_hint', language)}</p>}
          </div>

          {mode === 'sign_up' && (
            <label className="flex items-start gap-2 px-1 text-xs text-slate-700 dark:text-slate-300">
              <input required type="checkbox" className="mt-0.5 w-4 h-4 shrink-0 accent-emerald-700" />
              <span>{withLegalLinks(t('auth_agree', language), language, onClose)}</span>
            </label>
          )}

          {error && (
            <p role="alert" className="text-sm text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-800 rounded-2xl px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isBusy}
            className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-bold rounded-2xl shadow transition-colors"
          >
            {t(`auth_${mode}`, language)}
          </button>
        </form>

        <div className="flex items-center gap-3 my-4 text-xs text-slate-600 dark:text-slate-400">
          <span className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
          {t('auth_or', language)}
          <span className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
        </div>

        <button
          type="button"
          onClick={google}
          className="w-full flex items-center justify-center gap-3 py-3 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-bold rounded-2xl transition-colors"
        >
          <span className="text-lg font-black font-sans text-blue-600" aria-hidden>G</span>
          {t('auth_google', language)}
        </button>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-3 text-center">
          {withLegalLinks(t('auth_google_consent', language), language, onClose)}
        </p>
      </div>
    </div>
  );
};
