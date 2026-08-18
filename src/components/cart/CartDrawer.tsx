import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Grid3X3 } from 'lucide-react';
import { CartItem } from '../../types';
import { QuantityKeypad } from '../common/QuantityKeypad';

interface CartDrawerProps {
  isOpen: boolean;
  cartItems: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, colorName: string, delta: number) => void;
  onRemoveItem: (productId: string, colorName: string) => void;
  onProceedToCheckout: () => void;
  onSetExactQuantity?: (productId: string, colorName: string, newQuantity: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  cartItems,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onSetExactQuantity,
}) => {
  const [editingItem, setEditingItem] = useState<{
    productId: string;
    colorName: string;
    productName: string;
    price: number;
    quantity: number;
  } | null>(null);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const total = subtotal;

  const handleApplyKeypadQuantity = (newQty: number) => {
    if (editingItem && onSetExactQuantity) {
      onSetExactQuantity(editingItem.productId, editingItem.colorName, newQty);
    } else if (editingItem) {
      const delta = newQty - editingItem.quantity;
      if (delta !== 0) {
        onUpdateQuantity(editingItem.productId, editingItem.colorName, delta);
      }
    }
    setEditingItem(null);
  };

  return (
    <div
      id="cart-drawer-overlay"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end"
      onClick={(e) => {
        // Close and stay on same page when clicking backdrop
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-white w-full max-w-md h-full flex flex-col justify-between shadow-2xl animate-slide-left">
        {/* Header */}
        <div className="px-5 py-4 border-b border-stone-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-500 stroke-[2.2]" />
            <h2 className="text-base font-extrabold text-stone-900">
              Shopping Cart ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})
            </h2>
          </div>
          <button
            id="cart-drawer-close"
            onClick={onClose}
            className="p-1.5 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200 transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-5 h-5 stroke-[2]" />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mb-3">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="text-sm font-bold text-stone-800">Your cart is empty</h3>
              <p className="text-xs text-stone-500 mt-1 max-w-[200px]">
                Explore our premium collection of 3BS bags and add your favorites!
              </p>
            </div>
          ) : (
            cartItems.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.color.name}-${idx}`}
                className="bg-stone-50 border border-stone-200 rounded-2xl p-3 flex items-center gap-3.5"
              >
                <div className="w-16 h-16 rounded-xl bg-white p-1 border border-stone-200 overflow-hidden flex items-center justify-center shrink-0">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-contain mix-blend-multiply"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-stone-900 truncate">
                    {item.product.name}
                  </h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-stone-300"
                      style={{ backgroundColor: item.color.hex }}
                    />
                    <span className="text-[11px] text-stone-500">{item.color.name}</span>
                  </div>
                  <div className="text-xs font-extrabold text-stone-950 mt-1">
                    ₹{item.product.price.toLocaleString('en-IN')}
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex flex-col items-end gap-2">
                  <button
                    onClick={() => onRemoveItem(item.product.id, item.color.name)}
                    className="text-stone-400 hover:text-red-500 p-1 cursor-pointer transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  <div className="inline-flex items-center bg-white border border-stone-200 rounded-lg p-0.5 shadow-2xs">
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.color.name, -1)}
                      className="w-6 h-6 flex items-center justify-center text-stone-600 hover:bg-stone-100 rounded-md cursor-pointer"
                    >
                      <Minus className="w-3 h-3 stroke-[2.5]" />
                    </button>
                    <button
                      onClick={() =>
                        setEditingItem({
                          productId: item.product.id,
                          colorName: item.color.name,
                          productName: item.product.name,
                          price: item.product.price,
                          quantity: item.quantity,
                        })
                      }
                      title="Tap to change with Number Pad Keyboard"
                      className="min-w-[28px] px-1 text-center text-xs font-black text-stone-900 hover:bg-amber-100/70 rounded-xs py-0.5 cursor-pointer"
                    >
                      {item.quantity}
                    </button>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.color.name, 1)}
                      className="w-6 h-6 flex items-center justify-center text-stone-600 hover:bg-stone-100 rounded-md cursor-pointer"
                    >
                      <Plus className="w-3 h-3 stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Summary */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-stone-100 bg-[#FAFAFA] space-y-3">
            <div className="space-y-1.5 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span className="text-green-600 font-bold">FREE</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-stone-950 pt-2 border-t border-stone-200">
                <span>Total Amount</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              id="proceed-payment-button"
              onClick={onProceedToCheckout}
              className="w-full bg-amber-400 hover:bg-amber-500 active:scale-[0.99] text-stone-950 font-black text-xs py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xs transition-all uppercase tracking-wider cursor-pointer"
            >
              <span>PROCEED TO PAYMENT</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        )}
      </div>

      {/* Number Pad for Cart editing */}
      {editingItem && (
        <QuantityKeypad
          isOpen={true}
          initialQuantity={editingItem.quantity}
          unitPrice={editingItem.price}
          productName={editingItem.productName}
          onClose={() => setEditingItem(null)}
          onApply={handleApplyKeypadQuantity}
        />
      )}
    </div>
  );
};
