import React, { useState } from 'react';
import { ShoppingItem, Language, Market } from '../types';
import { MARKETS } from '../data/mockData';
import { formatPrice, localized, unitLabel } from '../utils/formatters';
import { ShoppingBag, Plus, Minus, Trash2, Printer, Check, X, Calculator, Share2 } from 'lucide-react';
import { t } from '../utils/translations';
import { isNative, shareText } from '../utils/native';

interface ShoppingListDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: ShoppingItem[];
  onUpdateQuantity: (vegId: string, quantity: number) => void;
  onRemoveItem: (vegId: string) => void;
  onClearList: () => void;
  language: Language;
  selectedMarketId: string;
}

export const ShoppingListDrawer: React.FC<ShoppingListDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearList,
  language,
  selectedMarketId
}) => {
  if (!isOpen) return null;

  const totalCost = items.reduce((sum, item) => sum + (item.quantity * item.pricePerUnit), 0);
  const selectedMarket = MARKETS.find(m => m.id === selectedMarketId) || MARKETS[0];

  // The app WebView cannot print, so the native app shares the list as text instead
  const handlePrint = () => {
    if (!isNative) {
      window.print();
      return;
    }
    const lines = items.map(item =>
      `• ${localized(item, 'name', language)} – ${item.quantity} ${unitLabel(item.unit, language)} × ${formatPrice(item.pricePerUnit, language)} = ${formatPrice(item.quantity * item.pricePerUnit, language)}`
    );
    shareText(`🛒 *${t('shopping_title', language)}* (${localized(selectedMarket, 'name', language)})\n${lines.join('\n')}\n💰 ${t('est_total', language)}: ${formatPrice(totalCost, language)}`);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 text-slate-900 dark:text-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300">
        
        {/* Top Bar */}
        <div className="p-4 pt-[calc(1rem+env(safe-area-inset-top))] bg-emerald-900 text-white flex items-center justify-between border-b border-emerald-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-800 rounded-xl">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="font-extrabold text-base font-sinhala">
                {t('shopping_title', language)}
              </h3>
              <p className="text-xs text-emerald-200 font-sinhala">
                {t('share_market', language)}: {localized(selectedMarket, 'name', language)}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-emerald-800 text-emerald-200 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content List */}
        <div className="p-4 flex-1 overflow-y-auto space-y-3 font-sinhala">
          {items.length === 0 ? (
            <div className="py-12 text-center text-slate-400 space-y-3">
              <Calculator className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-700" />
              <p className="text-sm">{t('empty_list', language)}</p>
            </div>
          ) : (
            items.map((item) => {
              const itemTotal = item.quantity * item.pricePerUnit;
              return (
                <div
                  key={item.vegetable_id}
                  className="bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 rounded-2xl p-3.5 flex items-center justify-between gap-3 shadow-sm"
                >
                  <div className="flex-1">
                    <div className="font-bold text-sm text-slate-900 dark:text-white">
                      {localized(item, 'name', language)}
                    </div>
                    <div className="text-xs text-slate-500 font-sans">
                      {formatPrice(item.pricePerUnit, language)} / {unitLabel(item.unit, language)}
                    </div>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="flex items-center gap-2 bg-white dark:bg-slate-900 px-2 py-1 rounded-xl border border-slate-200 dark:border-slate-700">
                    <button
                      onClick={() => onUpdateQuantity(item.vegetable_id, Math.max(0.25, item.quantity - 0.25))}
                      className="p-1 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>

                    <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 font-sans w-10 text-center">
                      {item.quantity} kg
                    </span>

                    <button
                      onClick={() => onUpdateQuantity(item.vegetable_id, item.quantity + 0.25)}
                      className="p-1 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Subtotal & Delete */}
                  <div className="text-right shrink-0">
                    <div className="font-extrabold text-sm text-slate-900 dark:text-white font-sans">
                      {formatPrice(itemTotal, language)}
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.vegetable_id)}
                      className="text-red-400 hover:text-red-600 text-xs mt-1"
                      title={t('remove', language)}
                    >
                      <Trash2 className="w-3.5 h-3.5 inline" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer & Total */}
        {items.length > 0 && (
          <div className="p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 space-y-3 font-sinhala">
            <div className="bg-emerald-900 text-white rounded-2xl p-4 flex justify-between items-center shadow-lg">
              <div>
                <span className="text-xs text-emerald-300 block">{t('est_total', language)}:</span>
                <span className="text-2xl font-black text-amber-400 font-sans">
                  {formatPrice(totalCost, language)}
                </span>
              </div>
              <button
                onClick={handlePrint}
                className="bg-amber-500 hover:bg-amber-600 text-emerald-950 px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow"
              >
                {isNative ? <Share2 className="w-4 h-4" /> : <Printer className="w-4 h-4" />}
                <span>{isNative ? t('share', language) : t('print', language)}</span>
              </button>
            </div>

            <button
              onClick={onClearList}
              className="w-full py-2 text-xs font-bold text-slate-500 hover:text-red-500 transition-colors text-center"
            >
              {t('clear_list', language)}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
