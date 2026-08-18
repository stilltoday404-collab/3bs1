import React, { useState, useEffect } from 'react';
import { X, Delete, Check, Plus, Minus, Hash } from 'lucide-react';

interface QuantityKeypadProps {
  isOpen: boolean;
  initialQuantity: number;
  unitPrice?: number;
  productName?: string;
  maxQuantity?: number;
  onClose: () => void;
  onApply: (quantity: number) => void;
}

export const QuantityKeypad: React.FC<QuantityKeypadProps> = ({
  isOpen,
  initialQuantity,
  unitPrice = 0,
  productName,
  maxQuantity = 99999,
  onClose,
  onApply,
}) => {
  const [currentValStr, setCurrentValStr] = useState<string>(String(initialQuantity));

  useEffect(() => {
    if (isOpen) {
      setCurrentValStr(String(initialQuantity || 1));
    }
  }, [isOpen, initialQuantity]);

  if (!isOpen) return null;

  const currentNum = parseInt(currentValStr, 10) || 0;

  const handleDigit = (digit: string) => {
    if (currentValStr === '0' || currentValStr === '') {
      setCurrentValStr(digit === '0' ? '1' : digit);
    } else {
      const nextStr = currentValStr + digit;
      const num = parseInt(nextStr, 10);
      if (num <= maxQuantity) {
        setCurrentValStr(nextStr);
      }
    }
  };

  const handleBackspace = () => {
    if (currentValStr.length <= 1) {
      setCurrentValStr('1');
    } else {
      setCurrentValStr(currentValStr.slice(0, -1));
    }
  };

  const handleClear = () => {
    setCurrentValStr('1');
  };

  const handleIncrement = () => {
    const next = Math.min(maxQuantity, (parseInt(currentValStr, 10) || 0) + 1);
    setCurrentValStr(String(next));
  };

  const handleDecrement = () => {
    const next = Math.max(1, (parseInt(currentValStr, 10) || 1) - 1);
    setCurrentValStr(String(next));
  };

  const handleConfirm = () => {
    const finalQty = Math.max(1, Math.min(maxQuantity, parseInt(currentValStr, 10) || 1));
    onApply(finalQty);
    onClose();
  };

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div
      id="quantity-keypad-overlay"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end justify-center p-0 sm:p-4 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl border border-stone-200 animate-slide-up flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 flex items-center gap-1">
                <Hash className="w-3 h-3 stroke-[2.5]" />
                Number Pad Keyboard
              </span>
              <h3 className="text-sm font-bold text-stone-900">Enter Any Quantity</h3>
            </div>
            {productName && (
              <p className="text-xs text-stone-500 truncate max-w-[240px] mt-0.5">
                {productName}
              </p>
            )}
          </div>

          <button
            id="keypad-close-btn"
            onClick={onClose}
            className="p-1.5 rounded-full bg-stone-100 text-stone-500 hover:text-stone-900 hover:bg-stone-200 transition-colors"
            aria-label="Close Keypad"
          >
            <X className="w-5 h-5 stroke-[2.2]" />
          </button>
        </div>

        {/* Big Display Screen */}
        <div className="mt-4 bg-[#FAFAFA] rounded-2xl p-4 border border-stone-200 flex flex-col items-center justify-center relative shadow-inner">
          <span className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider mb-1">
            Total Quantity
          </span>

          <div className="flex items-center justify-center gap-4">
            <button
              id="keypad-minus-btn"
              onClick={handleDecrement}
              className="w-10 h-10 rounded-xl bg-white border border-stone-200 text-stone-700 flex items-center justify-center shadow-xs hover:bg-amber-50 active:scale-95 transition-all"
            >
              <Minus className="w-4 h-4 stroke-[2.5]" />
            </button>

            <div className="flex items-baseline gap-1.5">
              <span className="text-4xl font-black text-stone-950 tracking-tight min-w-[50px] text-center">
                {currentValStr || '1'}
              </span>
              <span className="text-xs font-bold text-stone-400">bags</span>
            </div>

            <button
              id="keypad-plus-btn"
              onClick={handleIncrement}
              className="w-10 h-10 rounded-xl bg-white border border-stone-200 text-stone-700 flex items-center justify-center shadow-xs hover:bg-amber-50 active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

          {unitPrice > 0 && (
            <div className="mt-2 text-xs font-semibold text-stone-600 bg-white px-3.5 py-1.5 rounded-full border border-stone-200/80 shadow-2xs">
              Total Amount: <span className="font-extrabold text-stone-950">₹{(unitPrice * currentNum).toLocaleString('en-IN')}</span>
              <span className="text-[10px] text-stone-400 ml-1.5">(₹{unitPrice.toLocaleString('en-IN')} / bag)</span>
            </div>
          )}
        </div>

        {/* Numerical Keypad Grid (3x4) */}
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {keys.map((k) => (
            <button
              key={k}
              id={`keypad-digit-${k}`}
              onClick={() => handleDigit(k)}
              className="h-13 bg-stone-50 hover:bg-amber-100/60 active:bg-amber-200 text-stone-900 font-black text-xl rounded-xl border border-stone-200/80 shadow-xs transition-all flex items-center justify-center active:scale-95 cursor-pointer"
            >
              {k}
            </button>
          ))}

          {/* Clear Key */}
          <button
            id="keypad-clear-btn"
            onClick={handleClear}
            className="h-13 bg-stone-100 hover:bg-stone-200 active:bg-stone-300 text-stone-700 font-extrabold text-xs rounded-xl border border-stone-200 transition-all flex items-center justify-center active:scale-95 cursor-pointer uppercase tracking-wider"
          >
            CLEAR
          </button>

          {/* Zero Key */}
          <button
            id="keypad-digit-0"
            onClick={() => handleDigit('0')}
            className="h-13 bg-stone-50 hover:bg-amber-100/60 active:bg-amber-200 text-stone-900 font-black text-xl rounded-xl border border-stone-200/80 shadow-xs transition-all flex items-center justify-center active:scale-95 cursor-pointer"
          >
            0
          </button>

          {/* Backspace Key */}
          <button
            id="keypad-backspace-btn"
            onClick={handleBackspace}
            className="h-13 bg-stone-100 hover:bg-stone-200 active:bg-stone-300 text-stone-700 font-bold text-sm rounded-xl border border-stone-200 transition-all flex items-center justify-center active:scale-95 cursor-pointer"
            aria-label="Backspace"
          >
            <Delete className="w-5 h-5 stroke-[2.2]" />
          </button>
        </div>

        {/* Set Quantity Confirm Button */}
        <div className="mt-4 pt-2 border-t border-stone-100">
          <button
            id="keypad-apply-btn"
            onClick={handleConfirm}
            className="w-full bg-amber-400 hover:bg-amber-500 active:scale-[0.98] text-stone-950 font-black text-xs py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all uppercase tracking-wider cursor-pointer"
          >
            <Check className="w-5 h-5 stroke-[2.5]" />
            <span>Set Quantity to {currentNum} Bag{currentNum > 1 ? 's' : ''}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
