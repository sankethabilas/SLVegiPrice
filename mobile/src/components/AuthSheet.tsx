import React, { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LogIn, LogOut, UserPlus, X } from 'lucide-react-native';
import { authClient } from '../auth';
import { Language, t } from '../shared';
import { alpha, colors, shadow } from '../theme';
import { Txt } from './Txt';

interface AuthSheetProps {
  visible: boolean;
  onClose: () => void;
  language: Language;
}

type Mode = 'sign_in' | 'sign_up';

// Better Auth reports a failed fetch with no HTTP status, or a proxy 5xx when server/ is down
const errorKey = (mode: Mode, status?: number) =>
  !status || status >= 500 ? 'auth_network_error' : mode === 'sign_in' ? 'auth_error' : 'auth_signup_error';

// Bottom sheet: sign in / sign up form, or the account and sign out when signed in
export const AuthSheet: React.FC<AuthSheetProps> = ({ visible, onClose, language }) => {
  const insets = useSafeAreaInsets();
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const [mode, setMode] = useState<Mode>('sign_in');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  const run = async (action: () => Promise<{ error: { status?: number } | null }>, errMode: Mode) => {
    setIsBusy(true);
    setError(null);
    try {
      const { error: err } = await action();
      if (err) {
        setError(t(errorKey(errMode, err.status), language));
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

  const submit = () => {
    if (password.length < 8) {
      setError(t('auth_password_hint', language));
      return;
    }
    run(
      () => (mode === 'sign_in' ? authClient.signIn.email({ email: email.trim(), password }) : authClient.signUp.email({ name: name.trim(), email: email.trim(), password })),
      mode
    );
  };

  // Opens Google in the browser; the expo plugin brings the session back through the slvegiprice:// link
  const google = () => run(() => authClient.signIn.social({ provider: 'google', callbackURL: '/' }), 'sign_in');

  const signOut = async () => {
    await authClient.signOut().catch(() => {});
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <Pressable style={styles.backdrop} onPress={onClose}>
          <Pressable style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}>
            <View style={styles.titleRow}>
              <Txt size={18} weight="black">{user ? t('auth_account', language) : t(`auth_${mode}`, language)}</Txt>
              <Pressable onPress={onClose} accessibilityLabel="Close" hitSlop={10}>
                <X size={20} color={colors.slate[400]} />
              </Pressable>
            </View>

            {user ? (
              <View style={{ gap: 12 }}>
                <View>
                  <Txt size={16} weight="bold" numberOfLines={1}>{user.name}</Txt>
                  <Txt size={13} color={colors.slate[500]} sans numberOfLines={1}>{user.email}</Txt>
                </View>
                <Pressable onPress={signOut} style={styles.secondaryButton}>
                  <LogOut size={16} color={colors.slate[700]} />
                  <Txt size={14} weight="bold" color={colors.slate[700]}>{t('auth_sign_out', language)}</Txt>
                </Pressable>
              </View>
            ) : (
              <View style={{ gap: 12 }}>
                <View style={styles.tabs} accessibilityRole="tablist">
                  {(['sign_in', 'sign_up'] as Mode[]).map((m) => {
                    const on = mode === m;
                    const Icon = m === 'sign_in' ? LogIn : UserPlus;
                    return (
                      <Pressable
                        key={m}
                        accessibilityRole="tab"
                        accessibilityState={{ selected: on }}
                        onPress={() => { setMode(m); setError(null); }}
                        style={[styles.tab, on && styles.tabOn]}
                      >
                        <Icon size={16} color={on ? colors.white : colors.slate[600]} />
                        <Txt size={13} weight="bold" color={on ? colors.white : colors.slate[600]}>{t(`auth_${m}`, language)}</Txt>
                      </Pressable>
                    );
                  })}
                </View>

                {mode === 'sign_up' && (
                  <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder={t('auth_name', language)}
                    placeholderTextColor={colors.slate[400]}
                    accessibilityLabel={t('auth_name', language)}
                    autoComplete="name"
                    style={styles.input}
                  />
                )}
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder={t('auth_email', language)}
                  placeholderTextColor={colors.slate[400]}
                  accessibilityLabel={t('auth_email', language)}
                  autoComplete="email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  style={styles.input}
                />
                <View>
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder={t('auth_password', language)}
                    placeholderTextColor={colors.slate[400]}
                    accessibilityLabel={t('auth_password', language)}
                    autoComplete={mode === 'sign_in' ? 'current-password' : 'new-password'}
                    secureTextEntry
                    style={styles.input}
                    onSubmitEditing={submit}
                  />
                  {mode === 'sign_up' && (
                    <Txt size={11} color={colors.slate[500]} style={{ marginTop: 4, paddingHorizontal: 4 }}>{t('auth_password_hint', language)}</Txt>
                  )}
                </View>

                {error && (
                  <View style={styles.error} accessibilityRole="alert">
                    <Txt size={13} color={colors.red[600]}>{error}</Txt>
                  </View>
                )}

                <Pressable onPress={submit} disabled={isBusy} style={[styles.primaryButton, isBusy && { opacity: 0.6 }]}>
                  {isBusy && <ActivityIndicator size="small" color={colors.white} />}
                  <Txt size={14} weight="bold" color={colors.white}>{t(`auth_${mode}`, language)}</Txt>
                </Pressable>

                <View style={styles.orRow}>
                  <View style={styles.orLine} />
                  <Txt size={11} color={colors.slate[400]}>{t('auth_or', language)}</Txt>
                  <View style={styles.orLine} />
                </View>

                <Pressable onPress={google} disabled={isBusy} style={styles.secondaryButton}>
                  <Txt size={18} weight="black" color="#2563eb" sans>G</Txt>
                  <Txt size={14} weight="bold" color={colors.slate[800]}>{t('auth_google', language)}</Txt>
                </Pressable>
              </View>
            )}
          </Pressable>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: alpha(colors.slate[900], 0.6), justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 16,
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tabs: { flexDirection: 'row', gap: 4, padding: 4, backgroundColor: colors.slate[100], borderRadius: 16 },
  tab: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 8, borderRadius: 12 },
  tabOn: { backgroundColor: colors.emerald[600], ...shadow.sm },
  input: {
    borderWidth: 1, borderColor: colors.slate[300], backgroundColor: colors.slate[50], borderRadius: 16,
    paddingHorizontal: 16, paddingVertical: 12, fontSize: 15, color: colors.slate[900],
  },
  error: { backgroundColor: '#fef2f2', borderWidth: 1, borderColor: '#fca5a5', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 8 },
  primaryButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: colors.emerald[600], paddingVertical: 14, borderRadius: 16, ...shadow.md,
  },
  secondaryButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
    borderWidth: 1, borderColor: colors.slate[300], backgroundColor: colors.white, paddingVertical: 12, borderRadius: 16,
  },
  orRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  orLine: { flex: 1, height: 1, backgroundColor: colors.slate[200] },
});
