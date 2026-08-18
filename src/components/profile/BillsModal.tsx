import React from 'react';
import { X, FileText, Download, Printer, CheckCircle2 } from 'lucide-react';
import { OrderItem } from '../../types';

interface BillsModalProps {
  isOpen: boolean;
  orders: OrderItem[];
  onClose: () => void;
}

export const BillsModal: React.FC<BillsModalProps> = ({
  isOpen,
  orders,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-3xl sm:rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200 max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-extrabold text-stone-900">Purchase Bills & Invoices</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-stone-50 border border-stone-200 rounded-2xl p-4 flex items-center justify-between"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-stone-900">
                    Tax Invoice {order.orderNumber}
                  </span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-1.5 py-0.5 rounded">
                    PAID
                  </span>
                </div>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  {order.productName} • {order.date}
                </p>
                <p className="text-xs font-extrabold text-stone-950 mt-1">
                  ₹{order.totalPrice.toLocaleString('en-IN')} (Incl. GST)
                </p>
              </div>

              <button
                onClick={() => window.print()}
                className="p-2.5 rounded-xl bg-white border border-stone-200 text-stone-700 hover:bg-amber-50 hover:text-amber-600 hover:border-amber-400 transition-colors flex items-center gap-1 text-xs font-bold shadow-2xs"
                title="Download / Print Invoice"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">PDF</span>
              </button>
            </div>
          ))}
        </div>

        <div className="mt-5 text-center">
          <button
            onClick={onClose}
            className="w-full bg-stone-950 text-white text-xs font-bold py-3 rounded-xl hover:bg-stone-800"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
