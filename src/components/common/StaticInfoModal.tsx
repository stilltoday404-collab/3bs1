import React from 'react';
import { X, Info } from 'lucide-react';

interface StaticInfoModalProps {
  isOpen: boolean;
  title: string;
  content: string;
  onClose: () => void;
}

export const StaticInfoModal: React.FC<StaticInfoModalProps> = ({
  isOpen,
  title,
  content,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-3xl sm:rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200 max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Info className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-extrabold text-stone-900">{title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="text-xs text-stone-700 leading-relaxed whitespace-pre-line bg-stone-50 p-4 rounded-xl border border-stone-200">
          {content}
        </div>

        <div className="mt-5 text-center">
          <button
            onClick={onClose}
            className="w-full bg-amber-400 hover:bg-amber-500 text-stone-950 font-bold text-xs py-3 rounded-xl shadow-xs uppercase tracking-wider"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
