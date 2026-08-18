import React from 'react';
import { X, Heart, Trash2, ShoppingCart, Star } from 'lucide-react';
import { Product } from '../../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  wishlistProducts: Product[];
  onClose: () => void;
  onRemoveWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onOpenProduct: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  wishlistProducts,
  onClose,
  onRemoveWishlist,
  onAddToCart,
  onOpenProduct,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full flex flex-col justify-between shadow-2xl animate-slide-left">
        {/* Header */}
        <div className="px-5 py-4 border-b border-stone-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500 fill-red-500" />
            <h2 className="text-base font-extrabold text-stone-900">
              Wishlist ({wishlistProducts.length})
            </h2>
          </div>
          <button
            id="wishlist-drawer-close"
            onClick={onClose}
            className="p-1.5 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wishlist Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
          {wishlistProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mb-3">
                <Heart className="w-8 h-8 stroke-[1.5]" />
              </div>
              <h3 className="text-sm font-bold text-stone-800">Your wishlist is empty</h3>
              <p className="text-xs text-stone-500 mt-1 max-w-[200px]">
                Tap the heart icon on any bag to save it for later!
              </p>
            </div>
          ) : (
            wishlistProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-stone-200 rounded-2xl p-3 shadow-xs flex items-center gap-3.5"
              >
                <div
                  onClick={() => {
                    onClose();
                    onOpenProduct(product);
                  }}
                  className="w-16 h-16 rounded-xl bg-stone-100 p-1 cursor-pointer flex items-center justify-center shrink-0"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-contain mix-blend-multiply"
                  />
                </div>

                <div
                  onClick={() => {
                    onClose();
                    onOpenProduct(product);
                  }}
                  className="flex-1 min-w-0 cursor-pointer"
                >
                  <h4 className="text-xs font-bold text-stone-900 truncate">
                    {product.name}
                  </h4>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span className="text-[11px] font-semibold text-stone-800">{product.rating}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-extrabold text-stone-950">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-stone-400 line-through">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 items-end">
                  <button
                    onClick={() => onRemoveWishlist(product.id)}
                    className="p-1 text-stone-400 hover:text-red-500 transition-colors"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => {
                      onAddToCart(product);
                    }}
                    className="bg-amber-400 hover:bg-amber-500 text-stone-950 p-2 rounded-xl text-xs font-bold flex items-center gap-1 shadow-2xs transition-colors"
                    title="Add to cart"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
