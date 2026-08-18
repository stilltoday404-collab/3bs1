import React, { useState } from 'react';
import { ArrowLeft, Search, ShoppingBag, Heart, Star, ChevronDown, LayoutGrid, List } from 'lucide-react';
import { Product, Category } from '../../types';

interface ProductListScreenProps {
  categorySlug: string;
  categories: Category[];
  products: Product[];
  wishlistIds: string[];
  cartCount: number;
  onBack: () => void;
  onOpenProduct: (product: Product) => void;
  onToggleWishlist: (productId: string, e?: React.MouseEvent) => void;
  onOpenCart: () => void;
}

export const ProductListScreen: React.FC<ProductListScreenProps> = ({
  categorySlug,
  categories,
  products,
  wishlistIds,
  cartCount,
  onBack,
  onOpenProduct,
  onToggleWishlist,
  onOpenCart,
}) => {
  const currentCategory = categories.find((c) => c.slug === categorySlug) || {
    id: 'backpacks',
    name: 'Backpacks',
    slug: 'backpacks',
    itemCount: 42,
    image: '',
    subcategories: ['All', 'School', 'Laptop', 'Travel', 'Casual']
  };

  const [activeSubcategory, setActiveSubcategory] = useState('All');
  const [sortBy, setSortBy] = useState<'popular' | 'price-low' | 'price-high' | 'rating'>('popular');
  const [isGrid, setIsGrid] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSortOpen, setIsSortOpen] = useState(false);

  // Filter products by category and subcategory
  let filtered = products.filter((p) => {
    const matchesCat = categorySlug === 'all' || p.category === categorySlug;
    const matchesSub = activeSubcategory === 'All' || p.subCategory === activeSubcategory;
    const matchesSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSub && matchesSearch;
  });

  // Sort
  if (sortBy === 'popular') {
    filtered = [...filtered].sort((a, b) => b.reviewsCount - a.reviewsCount);
  } else if (sortBy === 'price-low') {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  }

  const subcategories = currentCategory.subcategories.length > 0
    ? currentCategory.subcategories
    : ['All', 'School', 'Laptop', 'Travel', 'Casual'];

  return (
    <div className="pb-24 pt-2 text-stone-900 bg-[#FAFAFA] min-h-screen">
      {/* Top Header */}
      <header className="px-5 py-2.5 flex items-center justify-between sticky top-0 bg-[#FAFAFA]/95 backdrop-blur-md z-30">
        <button
          id="product-list-back-button"
          onClick={onBack}
          className="p-1.5 -ml-1.5 text-stone-900 hover:text-amber-500 transition-colors"
          aria-label="Back"
        >
          <ArrowLeft className="w-6 h-6 stroke-[2.2]" />
        </button>

        <h1 className="text-lg font-bold text-stone-900 tracking-tight">
          {currentCategory.name}
        </h1>

        <div className="flex items-center gap-3">
          <button
            id="product-list-search-toggle"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="p-1.5 text-stone-900 hover:text-amber-500 transition-colors"
            aria-label="Search"
          >
            <Search className="w-5 h-5 stroke-[2.2]" />
          </button>

          <button
            id="product-list-cart-button"
            onClick={onOpenCart}
            className="relative p-1.5 text-stone-900 hover:text-amber-500 transition-colors"
            aria-label="Cart"
          >
            <ShoppingBag className="w-6 h-6 stroke-[1.9]" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-1 bg-amber-500 text-stone-950 font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center border border-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Expandable Search Input */}
      {isSearchOpen && (
        <div className="px-5 py-2">
          <input
            id="product-list-search-input"
            type="text"
            placeholder={`Search ${currentCategory.name.toLowerCase()}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
            className="w-full bg-white text-stone-900 placeholder:text-stone-400 rounded-xl px-4 py-2.5 text-sm border border-stone-300 shadow-xs focus:border-amber-400 outline-none"
          />
        </div>
      )}

      {/* Subcategory Filter Pills */}
      <div className="px-5 mt-2">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {subcategories.map((sub) => {
            const isActive = activeSubcategory === sub;
            return (
              <button
                key={sub}
                id={`subcat-pill-${sub}`}
                onClick={() => setActiveSubcategory(sub)}
                className={`px-5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-stone-950 text-white shadow-xs'
                    : 'bg-white text-stone-700 border border-stone-200/80 hover:bg-stone-50'
                }`}
              >
                {sub}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sort & View Controls */}
      <div className="px-5 mt-4 flex items-center justify-between relative">
        <div className="relative">
          <button
            id="sort-by-trigger"
            onClick={() => setIsSortOpen(!isSortOpen)}
            className="flex items-center gap-1.5 text-xs font-medium text-stone-800 hover:text-stone-950"
          >
            <span>Sort by:</span>
            <span className="font-bold capitalize">
              {sortBy === 'popular' ? 'Popular' : sortBy === 'price-low' ? 'Price: Low to High' : sortBy === 'price-high' ? 'Price: High to Low' : 'Rating'}
            </span>
            <ChevronDown className="w-3.5 h-3.5 stroke-[2.2]" />
          </button>

          {isSortOpen && (
            <div className="absolute left-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-stone-200 py-1.5 z-40">
              {[
                { id: 'popular', label: 'Popular' },
                { id: 'price-low', label: 'Price: Low to High' },
                { id: 'price-high', label: 'Price: High to Low' },
                { id: 'rating', label: 'Customer Rating' },
              ].map((option) => (
                <button
                  key={option.id}
                  onClick={() => {
                    setSortBy(option.id as any);
                    setIsSortOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs font-medium ${
                    sortBy === option.id ? 'bg-amber-50 text-amber-600 font-bold' : 'text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          id="toggle-layout-button"
          onClick={() => setIsGrid(!isGrid)}
          className="p-1.5 text-stone-800 hover:text-stone-950 rounded-lg hover:bg-stone-100"
          aria-label="Toggle Layout"
        >
          {isGrid ? (
            <LayoutGrid className="w-4 h-4 stroke-[2]" />
          ) : (
            <List className="w-4 h-4 stroke-[2]" />
          )}
        </button>
      </div>

      {/* Product List / Grid */}
      <div className="px-5 mt-4">
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200 mt-2">
            <p className="text-stone-500 text-sm">No bags found in this category.</p>
          </div>
        ) : isGrid ? (
          <div className="grid grid-cols-2 gap-3.5">
            {filtered.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              return (
                <div
                  key={product.id}
                  id={`product-grid-card-${product.id}`}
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
                      id={`wishlist-grid-btn-${product.id}`}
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

                    <div className="flex items-center gap-1.5 mt-1 flex-wrap">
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
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              return (
                <div
                  key={product.id}
                  id={`product-list-row-${product.id}`}
                  onClick={() => onOpenProduct(product)}
                  className="bg-white rounded-2xl p-3 border border-stone-200/80 shadow-xs cursor-pointer group hover:border-stone-300 transition-all flex items-center gap-3.5"
                >
                  <div className="w-24 h-24 rounded-xl bg-stone-100/80 overflow-hidden flex items-center justify-center p-2 shrink-0">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <h4 className="text-sm font-bold text-stone-900 truncate">
                        {product.name}
                      </h4>
                      <button
                        id={`wishlist-list-btn-${product.id}`}
                        onClick={(e) => onToggleWishlist(product.id, e)}
                        className="p-1 text-stone-600 hover:text-red-500"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            isWishlisted ? 'fill-red-500 text-red-500' : 'stroke-[2]'
                          }`}
                        />
                      </button>
                    </div>

                    <p className="text-[11px] text-stone-500 line-clamp-1 mt-0.5">
                      {product.description}
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-base font-extrabold text-stone-950">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-stone-500 line-through">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[9px] font-bold bg-amber-400 text-stone-950 px-1.5 py-0.5 rounded-xs">
                        {product.discount}% OFF
                      </span>
                    </div>

                    <div className="flex items-center gap-1 mt-1 text-stone-800">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span className="text-xs font-semibold text-stone-800">{product.rating}</span>
                      <span className="text-xs text-stone-500">({product.reviewsCount})</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
