import React, { useState, useEffect } from 'react';
import { X, Delete, Check, Phone, Hash } from 'lucide-react';

interface PhoneKeypadProps {
  isOpen: boolean;
  title?: string;
  initialValue?: string;
  onClose: () => void;
  onApply: (phone: string) => void;
}

export const PhoneKeypad: React.FC<PhoneKeypadProps> = ({
  isOpen,
  title = 'Enter 10-Digit Mobile Number',
  initialValue = '',
  onClose,
  onApply,
}) => {
  // Strip non-digits
  const cleanDigits = (val: string) => val.replace(/\D/g, '').slice(-10);
  const [digits, setDigits] = useState<string>(cleanDigits(initialValue));

  useEffect(() => {
    if (isOpen) {
      setDigits(cleanDigits(initialValue));
    }
  }, [isOpen, initialValue]);

  if (!isOpen) return null;

  const handleDigit = (d: string) => {
    if (digits.length < 10) {
      setDigits((prev) => prev + d);
    }
  };

  const handleBackspace = () => {
    setDigits((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    setDigits('');
  };

  const handleConfirm = () => {
    if (digits.length === 10) {
      onApply(digits);
      onClose();
    }
  };

  // Format as +91 XXXXX XXXXX
  const formattedDisplay = () => {
    if (digits.length === 0) return 'Enter 10 Digits';
    if (digits.length <= 5) return digits;
    return `${digits.slice(0, 5)} ${digits.slice(5)}`;
  };

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div
      id="phone-keypad-overlay"
      className="fixed inset-0 z-60 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl border border-stone-200 animate-slide-up flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <Phone className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-900">{title}</h3>
              <p className="text-[11px] text-stone-500">10-Digit On-Screen Number Keypad</p>
            </div>
          </div>

          <button
            id="phone-keypad-close"
            onClick={onClose}
            className="p-1.5 rounded-full bg-stone-100 text-stone-500 hover:text-stone-900 hover:bg-stone-200 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5 stroke-[2]" />
          </button>
        </div>

        {/* Display Box */}
        <div className="mt-4 bg-[#FAFAFA] rounded-2xl p-4 border border-stone-200 flex flex-col items-center justify-center shadow-inner">
          <span className="text-[10.5px] font-bold text-stone-400 uppercase tracking-wider mb-1 flex items-center gap-1">
            <span>🇮🇳 India (+91)</span>
          </span>

          <div className="text-2xl sm:text-3xl font-black tracking-widest text-stone-950 font-mono">
            {digits.length > 0 ? (
              <span className="text-stone-900">{formattedDisplay()}</span>
            ) : (
              <span className="text-stone-300">_ _ _ _ _   _ _ _ _ _</span>
            )}
          </div>

          <div className="mt-1 flex items-center gap-1.5">
            <span
              className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                digits.length === 10
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-stone-200 text-stone-600'
              }`}
            >
              {digits.length}/10 digits entered
            </span>
          </div>
        </div>

        {/* Keypad Grid (3x4) */}
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {keys.map((k) => (
            <button
              key={k}
              id={`phone-key-${k}`}
              onClick={() => handleDigit(k)}
              className="h-12 bg-stone-50 hover:bg-amber-100/60 active:bg-amber-200 text-stone-900 font-bold text-xl rounded-xl border border-stone-200/80 shadow-xs transition-all flex items-center justify-center active:scale-95 cursor-pointer"
            >
              {k}
            </button>
          ))}

          {/* Clear Button */}
          <button
            id="phone-key-clear"
            onClick={handleClear}
            className="h-12 bg-stone-100 hover:bg-stone-200 active:bg-stone-300 text-stone-700 font-extrabold text-xs rounded-xl border border-stone-200 transition-all flex items-center justify-center active:scale-95 cursor-pointer uppercase tracking-wider"
          >
            CLEAR
          </button>

          {/* 0 Key */}
          <button
            id="phone-key-0"
            onClick={() => handleDigit('0')}
            className="h-12 bg-stone-50 hover:bg-amber-100/60 active:bg-amber-200 text-stone-900 font-bold text-xl rounded-xl border border-stone-200/80 shadow-xs transition-all flex items-center justify-center active:scale-95 cursor-pointer"
          >
            0
          </button>

          {/* Backspace Button */}
          <button
            id="phone-key-backspace"
            onClick={handleBackspace}
            className="h-12 bg-stone-100 hover:bg-stone-200 active:bg-stone-300 text-stone-700 font-bold text-sm rounded-xl border border-stone-200 transition-all flex items-center justify-center active:scale-95 cursor-pointer"
            aria-label="Backspace"
          >
            <Delete className="w-5 h-5 stroke-[2.2]" />
          </button>
        </div>

        {/* Done / Set Button */}
        <div className="mt-4 pt-2 border-t border-stone-100">
          <button
            id="phone-keypad-done"
            onClick={handleConfirm}
            disabled={digits.length !== 10}
            className="w-full bg-amber-400 hover:bg-amber-500 disabled:opacity-40 disabled:cursor-not-allowed text-stone-950 font-black text-xs py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all uppercase tracking-wider cursor-pointer"
          >
            <Check className="w-4 h-4 stroke-[2.5]" />
            <span>Confirm Phone Number</span>
          </button>
        </div>
      </div>
    </div>
  );
};
