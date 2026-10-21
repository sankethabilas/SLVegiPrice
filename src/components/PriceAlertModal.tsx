import React, { useState } from 'react';
import { Vegetable, PriceAlert, Language } from '../types';
import { MARKETS } from '../data/mockData';
import { Bell, Check, X, Phone, Mail, MessageSquare } from 'lucide-react';
import { t } from '../utils/translations';

interface PriceAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  vegetables: Vegetable[];
  initialVeg?: Vegetable;
  activeAlerts: PriceAlert[];
  onCreateAlert: (alert: PriceAlert) => void;
  onDeleteAlert: (alertId: string) => void;
  language: Language;
}

export const PriceAlertModal: React.FC<PriceAlertModalProps> = ({
  isOpen,
  onClose,
  vegetables,
  initialVeg,
  activeAlerts,
  onCreateAlert,
  onDeleteAlert,
  language
}) => {
  if (!isOpen) return null;

  const [selectedVegId, setSelectedVegId] = useState<string>(initialVeg ? initialVeg.id : vegetables[0]?.id || 'carrot');
  const [targetPrice, setTargetPrice] = useState<number>(200);
  const [marketId, setMarketId] = useState<string>('dambulla');
  const [channel, setChannel] = useState<'whatsapp' | 'sms' | 'email'>('whatsapp');
  const [contact, setContact] = useState<string>('');
  const [submittedSuccess, setSubmittedSuccess] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact) return;

    const selectedVeg = vegetables.find(v => v.id === selectedVegId);
    const selectedMarket = MARKETS.find(m => m.id === marketId);

    const newAlert: PriceAlert = {
      id: `alert-${Date.now()}`,
      vegetable_id: selectedVegId,
      vegetable_name_si: selectedVeg?.name_si || '',
      target_price: targetPrice,
      market_id: marketId,
      market_name_si: selectedMarket?.name_si || '',
      condition: 'below',
      notify_channel: channel,
      contact: contact,
      active: true,
      created_at: 'දැන්'
    };

    onCreateAlert(newAlert);
    setSubmittedSuccess(true);
    setTimeout(() => {
      setSubmittedSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 font-sinhala relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-amber-500/20 text-amber-500 rounded-2xl border border-amber-500/30">
            <Bell className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {t('alerts_title', language)}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('alerts_subtitle', language)}
            </p>
          </div>
        </div>

        {submittedSuccess ? (
          <div className="bg-emerald-100 text-emerald-900 p-6 rounded-2xl text-center space-y-2">
            <Check className="w-10 h-10 mx-auto text-emerald-600" />
            <h4 className="font-bold text-base">මිල ඇඟවීම සාර්ථකව සක්‍රීය කරන ලදී!</h4>
            <p className="text-xs">මිල සීමාවට පැමිණි විට ඔබට WhatsApp / SMS මගින් පණිවිඩයක් ලැබෙනු ඇත.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Vegetable Choice */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                එළවළු වර්ගය තෝරන්න:
              </label>
              <select
                value={selectedVegId}
                onChange={(e) => setSelectedVegId(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-bold rounded-xl p-2.5"
              >
                {vegetables.map(v => (
                  <option key={v.id} value={v.id}>
                    {v.name_si} ({v.name_en})
                  </option>
                ))}
              </select>
            </div>

            {/* Target Price */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                මිල (රු. 1kg සඳහා) මේ ප්‍රමාණයට වඩා අඩු වූ විට දන්වන්න:
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-emerald-600">රු.</span>
                <input
                  type="number"
                  value={targetPrice}
                  onChange={(e) => setTargetPrice(Number(e.target.value))}
                  placeholder="200"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-bold rounded-xl pl-9 pr-4 py-2.5"
                  required
                />
              </div>
            </div>

            {/* Target Market */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                අධීක්ෂණය කළ යුතු වෙළඳපොල:
              </label>
              <select
                value={marketId}
                onChange={(e) => setMarketId(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-bold rounded-xl p-2.5"
              >
                {MARKETS.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.name_si}
                  </option>
                ))}
              </select>
            </div>

            {/* Channel Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                දැනුම්දීම් ලබාගන්නා මාර්ගය:
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setChannel('whatsapp')}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 ${
                    channel === 'whatsapp' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={() => setChannel('sms')}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 ${
                    channel === 'sms' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>SMS</span>
                </button>

                <button
                  type="button"
                  onClick={() => setChannel('email')}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 ${
                    channel === 'email' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </button>
              </div>
            </div>

            {/* Contact Input */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                {channel === 'email' ? 'විද්‍යුත් තැපෑල (Email):' : 'දුරකථන අංකය (WhatsApp / Mobile):'}
              </label>
              <input
                type={channel === 'email' ? 'email' : 'tel'}
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={channel === 'email' ? 'example@gmail.com' : '077 123 4567'}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-bold rounded-xl p-2.5"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-lg transition-all"
            >
              ඇඟවීම සක්‍රීය කරන්න
            </button>
          </form>
        )}

        {/* Existing active alerts */}
        {activeAlerts.length > 0 && (
          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
            <h4 className="font-bold text-xs text-slate-700 dark:text-slate-300 mb-2">
              ඔබගේ සක්‍රීය ඇඟවීම් ({activeAlerts.length}):
            </h4>
            <div className="space-y-2">
              {activeAlerts.map(alert => (
                <div key={alert.id} className="bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">{alert.vegetable_name_si}</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold ml-2">&lt; රු. {alert.target_price}</span>
                    <span className="text-slate-400 text-[10px] block font-sans">{alert.contact} ({alert.notify_channel})</span>
                  </div>
                  <button
                    onClick={() => onDeleteAlert(alert.id)}
                    className="text-red-500 hover:text-red-700 text-xs font-bold px-2 py-1"
                  >
                    ඉවත් කරන්න
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
