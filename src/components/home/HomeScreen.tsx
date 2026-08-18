import React from 'react';
import { Search, Heart, ShoppingBag, Bell, Star, Truck, ShieldCheck, RotateCcw } from 'lucide-react';
import { Logo } from '../common/Logo';
import { Product, Category } from '../../types';

interface HomeScreenProps {
  products?: Product[];
  categories?: Category[];
  topPicks?: Product[];
  bestSellers?: Product[];
  wishlistIds?: string[];
  cartCount?: number;
  notificationsCount?: number;
  wishlistCount?: number;
  onOpenProduct: (product: Product) => void;
  onSelectCategory: (categorySlug: string) => void;
  onToggleWishlist: (productId: string, e?: React.MouseEvent) => void;
  onOpenCart: () => void;
  onOpenNotifications?: () => void;
  onOpenWishlist?: () => void;
  onViewAllCategories: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  products = [],
  categories = [],
  topPicks,
  bestSellers,
  wishlistIds = [],
  cartCount = 0,
  notificationsCount = 0,
  wishlistCount = 0,
  onOpenProduct,
  onSelectCategory,
  onToggleWishlist,
  onOpenCart,
  onOpenNotifications,
  onOpenWishlist,
  onViewAllCategories,
}) => {
  // Derive top picks and best sellers if not explicitly provided
  const resolvedTopPicks = (topPicks && topPicks.length > 0)
    ? topPicks
    : products.filter((p) => p.isTopPick).length > 0
    ? products.filter((p) => p.isTopPick)
    : products.slice(0, 4);

  const resolvedBestSellers = (bestSellers && bestSellers.length > 0)
    ? bestSellers
    : products.filter((p) => p.isBestSelling).length > 0
    ? products.filter((p) => p.isBestSelling)
    : products.slice(2, 6);

  return (
    <div className="pb-24 pt-2 text-stone-900 bg-[#FAFAFA] min-h-screen">
      {/* Top App Header without sidebar/menu button */}
      <header className="px-5 py-3 flex items-center justify-between sticky top-0 bg-[#FAFAFA]/95 backdrop-blur-md z-30">
        <Logo size="md" />

        <div className="flex items-center gap-2.5">
          {/* Wishlist Heart Icon */}
          <button
            id="home-wishlist-button"
            onClick={onOpenWishlist}
            className="relative p-1.5 text-stone-900 hover:text-amber-500 transition-colors"
            aria-label="Wishlist"
          >
            <Heart className="w-6 h-6 stroke-[1.9]" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-1 bg-amber-500 text-stone-950 font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center border border-white">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Icon */}
          <button
            id="home-cart-button"
            onClick={onOpenCart}
            className="relative p-1.5 text-stone-900 hover:text-amber-500 transition-colors"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="w-6 h-6 stroke-[1.9]" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-1 bg-amber-500 text-stone-950 font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center border border-white">
                {cartCount}
              </span>
            )}
          </button>

          {/* Notifications Bell */}
          <button
            id="home-notifications-button"
            onClick={onOpenNotifications}
            className="relative p-1.5 text-stone-900 hover:text-amber-500 transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-6 h-6 stroke-[1.9]" />
            {notificationsCount > 0 && (
              <span className="absolute -top-0.5 -right-1 bg-amber-500 text-stone-950 font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center border border-white">
                {notificationsCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Search Input Bar */}
      <div className="px-5 mt-2">
        <div
          id="home-search-bar"
          onClick={() => onSelectCategory('backpacks')}
          className="w-full bg-[#F3F4F6] text-stone-500 rounded-xl px-4 py-3 flex items-center gap-2.5 text-sm font-normal cursor-pointer transition-all hover:bg-stone-200/80 active:scale-[0.99] border border-transparent"
        >
          <Search className="w-4 h-4 text-stone-500 stroke-[2.2]" />
          <span className="text-stone-400">Search bags, backpacks, duffels...</span>
        </div>
      </div>

      {/* Hero Banner ("Carry Your Style") */}
      <div className="px-5 mt-4">
        <div
          id="hero-banner"
          onClick={() => onSelectCategory('backpacks')}
          className="relative rounded-2xl overflow-hidden cursor-pointer shadow-xs bg-gradient-to-r from-[#F7ECE4] via-[#F3E3D7] to-[#E9D5C5] p-5 flex items-center justify-between min-h-[175px] border border-stone-200/40"
        >
          <div className="z-10 max-w-[55%]">
            <span className="bg-amber-400 text-stone-950 font-black text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider mb-2 inline-block">
              40% OFF
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900 leading-[1.15] tracking-tight">
              PREMIUM<br />BACKPACKS
            </h2>
            <p className="text-[11px] font-medium text-stone-600 mt-1 leading-snug">
              Designed for modern lifestyle & daily commute
            </p>
            <button
              id="hero-shop-now-button"
              className="mt-3 bg-stone-950 text-white text-[10px] font-bold tracking-wider px-3.5 py-1.5 rounded-lg uppercase shadow-xs hover:bg-stone-800 transition-colors"
            >
              SHOP NOW
            </button>
          </div>
          <div className="absolute -right-2 -bottom-2 w-[50%] h-[110%] flex items-end justify-end pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80"
              alt="3BS Hero Backpack"
              className="object-contain w-full h-full drop-shadow-xl translate-y-1 scale-105"
            />
          </div>
        </div>
      </div>

      {/* Circular Categories Row */}
      <div className="px-5 mt-5">
        <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar py-1">
          {(categories || []).slice(0, 4).map((cat) => (
            <button
              key={cat.id}
              id={`cat-circle-${cat.id}`}
              onClick={() => onSelectCategory(cat.slug)}
              className="flex flex-col items-center gap-1.5 flex-1 min-w-[64px] group"
            >
              <div className="w-14 h-14 rounded-full bg-[#F3F4F6] p-2 flex items-center justify-center border border-stone-200/60 shadow-2xs transition-transform group-hover:scale-105 group-active:scale-95 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <span className="text-[11px] font-semibold text-stone-800 whitespace-nowrap text-center truncate max-w-[68px]">
                {cat.name}
              </span>
            </button>
          ))}
          {/* "More" Category Icon */}
          <button
            id="cat-circle-more"
            onClick={onViewAllCategories}
            className="flex flex-col items-center gap-1.5 flex-1 min-w-[64px] group"
          >
            <div className="w-14 h-14 rounded-full bg-[#F3F4F6] p-2 flex items-center justify-center border border-stone-200/60 shadow-2xs transition-transform group-hover:scale-105 group-active:scale-95">
              <div className="grid grid-cols-2 gap-1 w-5 h-5">
                <div className="w-2 h-2 rounded-[2px] bg-stone-700"></div>
                <div className="w-2 h-2 rounded-[2px] bg-stone-700"></div>
                <div className="w-2 h-2 rounded-[2px] bg-stone-700"></div>
                <div className="w-2 h-2 rounded-[2px] bg-stone-700"></div>
              </div>
            </div>
            <span className="text-[11px] font-semibold text-stone-800 whitespace-nowrap">
              More
            </span>
          </button>
        </div>
      </div>

      {/* Value Props Strip */}
      <div className="px-5 mt-4">
        <div className="grid grid-cols-3 gap-2 bg-[#F9FAFB] rounded-xl p-2.5 border border-stone-200/70">
          <div className="flex items-center gap-2">
            <div className="p-1 rounded-md bg-stone-100 text-stone-800">
              <Truck className="w-4 h-4 stroke-[2]" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-stone-900 leading-none">Free Delivery</p>
              <p className="text-[9px] text-stone-600 mt-0.5">On all orders</p>
            </div>
          </div>
          <div className="flex items-center gap-2 border-l border-stone-200 pl-2">
            <div className="p-1 rounded-md bg-stone-100 text-stone-800">
              <ShieldCheck className="w-4 h-4 stroke-[2]" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-stone-900 leading-none">100% Original</p>
              <p className="text-[9px] text-stone-600 mt-0.5">Quality Products</p>
            </div>
          </div>
          <div className="flex items-center gap-2 border-l border-stone-200 pl-2">
            <div className="p-1 rounded-md bg-stone-100 text-stone-800">
              <RotateCcw className="w-4 h-4 stroke-[2]" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-stone-900 leading-none">Easy Returns</p>
              <p className="text-[9px] text-stone-600 mt-0.5">7 days return</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Picks For You Section */}
      <section className="px-5 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-bold text-stone-900 tracking-tight">Top Picks For You</h3>
          <button
            id="view-all-top-picks"
            onClick={() => onSelectCategory('backpacks')}
            className="text-xs font-semibold text-amber-600 hover:text-amber-700 flex items-center gap-0.5"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          {resolvedTopPicks.slice(0, 2).map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            return (
              <div
                key={product.id}
                id={`product-card-${product.id}`}
                onClick={() => onOpenProduct(product)}
                className="bg-white rounded-2xl p-3 border border-stone-200/80 shadow-xs cursor-pointer group hover:border-stone-300 transition-all flex flex-col justify-between"
              >
                {/* Product Image Box */}
                <div className="relative aspect-square w-full rounded-xl bg-stone-100/80 overflow-hidden flex items-center justify-center p-2 mb-2.5">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-200"
                  />
                  <button
                    id={`wishlist-toggle-${product.id}`}
                    onClick={(e) => onToggleWishlist(product.id, e)}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 backdrop-blur-xs text-stone-700 hover:text-red-500 shadow-xs transition-colors"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isWishlisted ? 'fill-red-500 text-red-500' : 'stroke-[2]'
                      }`}
                    />
                  </button>
                </div>

                {/* Product Meta */}
                <div>
                  <h4 className="text-xs font-bold text-stone-900 truncate leading-snug">
                    {product.name}
                  </h4>

                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-sm font-extrabold text-stone-950">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[11px] text-stone-500 line-through">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[9px] font-bold bg-amber-400 text-stone-950 px-1 py-0.5 rounded-xs ml-auto">
                      {product.discount}% OFF
                    </span>
                  </div>

                  <div className="flex items-center gap-1 mt-1.5 text-stone-800">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span className="text-[11px] font-semibold text-stone-800">{product.rating}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Promotional Dark Banner ("Up to 50% OFF On Selected Bags") */}
      <div className="px-5 mt-5">
        <div
          id="promo-deals-banner"
          onClick={() => onSelectCategory('duffel-bags')}
          className="relative rounded-2xl overflow-hidden cursor-pointer bg-stone-950 text-white p-4.5 flex items-center justify-between border border-stone-800 shadow-md"
        >
          <div className="z-10 max-w-[58%]">
            <h3 className="text-lg font-extrabold tracking-tight text-white leading-tight">
              Up to <span className="text-amber-400 font-black">50% OFF</span>
              <br />
              On Selected Bags
            </h3>
            <button
              id="explore-deals-button"
              className="mt-3 bg-amber-400 text-stone-950 text-[10px] font-extrabold tracking-wider px-3.5 py-1.5 rounded-md uppercase hover:bg-amber-300 transition-colors"
            >
              EXPLORE DEALS
            </button>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-[45%] flex items-center justify-center p-2">
            <img
              src="https://images.unsplash.com/photo-1547949003-9792a18a2601?w=500&auto=format&fit=crop&q=80"
              alt="Deals Bag"
              className="w-full h-full object-contain drop-shadow-xl"
            />
          </div>
        </div>
      </div>

      {/* Best Selling Section */}
      <section className="px-5 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-bold text-stone-900 tracking-tight">Best Selling</h3>
          <button
            id="view-all-best-sellers"
            onClick={() => onSelectCategory('backpacks')}
            className="text-xs font-semibold text-amber-600 hover:text-amber-700 flex items-center gap-0.5"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          {resolvedBestSellers.slice(0, 4).map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            return (
              <div
                key={product.id}
                id={`best-seller-${product.id}`}
                onClick={() => onOpenProduct(product)}
                className="bg-white rounded-2xl p-3 border border-stone-200/80 shadow-xs cursor-pointer group hover:border-stone-300 transition-all flex flex-col justify-between"
              >
                <div className="relative aspect-square w-full rounded-xl bg-stone-100/80 overflow-hidden flex items-center justify-center p-2 mb-2.5">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-200"
                  />
                  <button
                    id={`wishlist-toggle-bs-${product.id}`}
                    onClick={(e) => onToggleWishlist(product.id, e)}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 backdrop-blur-xs text-stone-700 hover:text-red-500 shadow-xs transition-colors"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isWishlisted ? 'fill-red-500 text-red-500' : 'stroke-[2]'
                      }`}
                    />
                  </button>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-stone-900 truncate leading-snug">
                    {product.name}
                  </h4>

                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-sm font-extrabold text-stone-950">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[11px] text-stone-500 line-through">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[9px] font-bold bg-amber-400 text-stone-950 px-1 py-0.5 rounded-xs ml-auto">
                      {product.discount}% OFF
                    </span>
                  </div>

                  <div className="flex items-center gap-1 mt-1.5 text-stone-800">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span className="text-[11px] font-semibold text-stone-800">{product.rating}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
