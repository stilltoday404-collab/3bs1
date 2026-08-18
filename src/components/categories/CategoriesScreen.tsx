import React, { useState, useMemo } from 'react';
import {
  Search,
  ShoppingBag,
  Heart,
  Bell,
  X,
  ChevronRight,
  LayoutGrid,
  List,
  Sparkles,
  ArrowRight,
  SlidersHorizontal,
} from 'lucide-react';
import { Logo } from '../common/Logo';
import { Category } from '../../types';

interface CategoriesScreenProps {
  categories: Category[];
  cartCount: number;
  wishlistCount?: number;
  notificationsCount?: number;
  onSelectCategory: (categorySlug: string) => void;
  onOpenCart: () => void;
  onOpenWishlist?: () => void;
  onOpenNotifications?: () => void;
}

export const CategoriesScreen: React.FC<CategoriesScreenProps> = ({
  categories = [],
  cartCount = 0,
  wishlistCount = 0,
  notificationsCount = 0,
  onSelectCategory,
  onOpenCart,
  onOpenWishlist,
  onOpenNotifications,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  // Filter categories by search term and selected quick tag
  const filteredCategories = useMemo(() => {
    return categories.filter((cat) => {
      const matchesSearch =
        !searchQuery.trim() ||
        cat.name.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
        cat.subcategories?.some((sub) =>
          sub.toLowerCase().includes(searchQuery.toLowerCase().trim())
        );

      const matchesTag =
        selectedTag === 'all' ||
        cat.slug === selectedTag ||
        cat.subcategories?.some(
          (sub) => sub.toLowerCase() === selectedTag.toLowerCase()
        );

      return matchesSearch && matchesTag;
    });
  }, [categories, searchQuery, selectedTag]);

  // Total items calculation across all categories
  const totalItemsCount = useMemo(() => {
    return categories.reduce((sum, c) => sum + (c.itemCount || 0), 0);
  }, [categories]);

  const handleImageError = (catId: string) => {
    setImageErrors((prev) => ({ ...prev, [catId]: true }));
  };

  return (
    <div className="pb-28 pt-2 text-stone-900 bg-[#FAFAFA] min-h-screen">
      {/* Top Header */}
      <header className="px-5 py-2.5 flex items-center justify-between sticky top-0 bg-[#FAFAFA]/95 backdrop-blur-md z-30 border-b border-stone-100">
        <Logo size="md" />

        <div className="flex items-center gap-2">
          {/* Wishlist Button */}
          {onOpenWishlist && (
            <button
              id="categories-wishlist-button"
              onClick={onOpenWishlist}
              className="relative p-2 text-stone-700 hover:text-amber-600 transition-colors cursor-pointer rounded-full hover:bg-stone-100"
              aria-label="Wishlist"
              title="Saved Wishlist"
            >
              <Heart className="w-5 h-5 stroke-[1.9]" />
              {wishlistCount > 0 && (
                <span className="absolute 0 top-0.5 right-0.5 bg-rose-500 text-white font-bold text-[9px] min-w-[15px] h-[15px] rounded-full flex items-center justify-center px-0.5 border border-white">
                  {wishlistCount}
                </span>
              )}
            </button>
          )}

          {/* Notifications Button */}
          {onOpenNotifications && (
            <button
              id="categories-notifications-button"
              onClick={onOpenNotifications}
              className="relative p-2 text-stone-700 hover:text-amber-600 transition-colors cursor-pointer rounded-full hover:bg-stone-100"
              aria-label="Notifications"
              title="Notifications"
            >
              <Bell className="w-5 h-5 stroke-[1.9]" />
              {notificationsCount > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-amber-500 text-stone-950 font-bold text-[9px] min-w-[15px] h-[15px] rounded-full flex items-center justify-center px-0.5 border border-white">
                  {notificationsCount}
                </span>
              )}
            </button>
          )}

          {/* Cart Button */}
          <button
            id="categories-cart-button"
            onClick={onOpenCart}
            className="relative p-2 text-stone-700 hover:text-amber-600 transition-colors cursor-pointer rounded-full hover:bg-stone-100"
            aria-label="Cart"
            title="Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.9]" />
            {cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 bg-amber-500 text-stone-950 font-bold text-[9px] min-w-[15px] h-[15px] rounded-full flex items-center justify-center px-0.5 border border-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Page Title & Subtitle Banner */}
      <div className="px-5 mt-3.5 flex items-end justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-amber-600 mb-1">
            <Sparkles className="w-3.5 h-3.5 stroke-[2.5]" />
            <span className="text-[11px] font-extrabold uppercase tracking-wider">
              3BS Bag Collections
            </span>
          </div>
          <h1 className="text-2xl font-black text-stone-900 tracking-tight leading-tight">
            Explore Categories
          </h1>
          <p className="text-xs text-stone-500 mt-0.5">
            {categories.length} Collections · {totalItemsCount}+ Handcrafted Styles
          </p>
        </div>

        {/* View Switcher (Grid / List) */}
        <div className="flex items-center bg-stone-100 p-0.5 rounded-xl border border-stone-200/70">
          <button
            id="categories-view-grid-btn"
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-lg transition-all ${
              viewMode === 'grid'
                ? 'bg-white text-stone-950 shadow-xs font-bold'
                : 'text-stone-500 hover:text-stone-800'
            }`}
            aria-label="Grid View"
            title="2-Column Grid View"
          >
            <LayoutGrid className="w-4 h-4 stroke-[2]" />
          </button>
          <button
            id="categories-view-list-btn"
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded-lg transition-all ${
              viewMode === 'list'
                ? 'bg-white text-stone-950 shadow-xs font-bold'
                : 'text-stone-500 hover:text-stone-800'
            }`}
            aria-label="List View"
            title="Detailed List View"
          >
            <List className="w-4 h-4 stroke-[2]" />
          </button>
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="px-5 mt-4">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none stroke-[2.2]" />
          <input
            id="categories-search-input"
            type="text"
            placeholder="Search categories (e.g. Backpacks, Duffel, Laptop)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white text-stone-900 placeholder:text-stone-400 rounded-2xl pl-10 pr-10 py-3 text-xs sm:text-sm font-medium border border-stone-200/90 shadow-2xs focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all outline-none"
          />
          {searchQuery && (
            <button
              id="categories-clear-search-btn"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 p-1 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100 transition-colors"
              aria-label="Clear search"
            >
              <X className="w-4 h-4 stroke-[2]" />
            </button>
          )}
        </div>
      </div>

      {/* Quick Filter Horizontal Chips */}
      <div className="mt-3 px-5 overflow-x-auto no-scrollbar flex items-center gap-2 pb-1">
        <button
          id="category-tag-all"
          onClick={() => setSelectedTag('all')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
            selectedTag === 'all'
              ? 'bg-stone-900 text-white shadow-xs'
              : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-300'
          }`}
        >
          All Collections ({categories.length})
        </button>

        {categories.map((cat) => {
          const isActive = selectedTag === cat.slug;
          return (
            <button
              key={cat.id}
              id={`category-tag-${cat.slug}`}
              onClick={() => setSelectedTag(isActive ? 'all' : cat.slug)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-amber-500 text-stone-950 shadow-xs'
                  : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-300 hover:text-stone-900'
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Categories Content */}
      <div className="px-5 mt-4">
        {/* Results Counter if searching or filtered */}
        {(searchQuery || selectedTag !== 'all') && (
          <div className="flex items-center justify-between mb-3 text-xs text-stone-500">
            <span>
              Showing <strong className="text-stone-900 font-bold">{filteredCategories.length}</strong> of{' '}
              {categories.length} categories
            </span>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedTag('all');
              }}
              className="text-amber-600 font-bold hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* 1. Grid View Mode */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-2 gap-3.5">
            {filteredCategories.map((category) => {
              const isImgFailed = imageErrors[category.id];
              return (
                <div
                  key={category.id}
                  id={`category-card-${category.id}`}
                  onClick={() => onSelectCategory(category.slug)}
                  className="bg-white rounded-2xl p-3.5 border border-stone-200/80 shadow-xs cursor-pointer group hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden"
                >
                  {/* Item Count Badge */}
                  <div className="flex items-center justify-between w-full mb-1">
                    <span className="text-[10px] font-extrabold text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full">
                      {category.itemCount || 20}+ items
                    </span>
                    <div className="w-5 h-5 rounded-full bg-stone-50 group-hover:bg-amber-500 text-stone-400 group-hover:text-stone-950 flex items-center justify-center transition-colors">
                      <ChevronRight className="w-3 h-3 stroke-[2.5]" />
                    </div>
                  </div>

                  {/* Image Container with Soft Shadow & Hover Scale */}
                  <div className="w-full h-28 sm:h-32 flex items-center justify-center my-2 p-1.5 relative">
                    {!isImgFailed && category.image ? (
                      <img
                        src={category.image}
                        alt={category.name}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(category.id)}
                        className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-108 transition-transform duration-300 drop-shadow-sm"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600">
                        <ShoppingBag className="w-8 h-8 stroke-[1.8]" />
                      </div>
                    )}
                  </div>

                  {/* Category Title & Subcategories Preview */}
                  <div className="mt-1">
                    <h3 className="text-sm font-extrabold text-stone-900 group-hover:text-amber-600 transition-colors leading-tight">
                      {category.name}
                    </h3>

                    {/* Subcategories preview line */}
                    {category.subcategories && category.subcategories.length > 1 && (
                      <p className="text-[10.5px] text-stone-500 mt-1 truncate">
                        {category.subcategories.filter((s) => s !== 'All').slice(0, 3).join(' · ')}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 2. Detailed List View Mode */}
        {viewMode === 'list' && (
          <div className="space-y-3">
            {filteredCategories.map((category) => {
              const isImgFailed = imageErrors[category.id];
              return (
                <div
                  key={category.id}
                  id={`category-list-card-${category.id}`}
                  onClick={() => onSelectCategory(category.slug)}
                  className="bg-white rounded-2xl p-3.5 border border-stone-200/80 shadow-xs cursor-pointer group hover:border-amber-400 hover:shadow-sm transition-all flex items-center justify-between gap-3.5"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {/* Category Image Thumbnail */}
                    <div className="w-16 h-16 rounded-xl bg-stone-50 border border-stone-100 flex items-center justify-center p-1 shrink-0 overflow-hidden">
                      {!isImgFailed && category.image ? (
                        <img
                          src={category.image}
                          alt={category.name}
                          referrerPolicy="no-referrer"
                          onError={() => handleImageError(category.id)}
                          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-108 transition-transform duration-200"
                        />
                      ) : (
                        <ShoppingBag className="w-6 h-6 text-amber-600 stroke-[1.8]" />
                      )}
                    </div>

                    {/* Information & Subcategory chips */}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-extrabold text-stone-900 group-hover:text-amber-600 transition-colors leading-tight">
                          {category.name}
                        </h3>
                        <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200/60 px-1.5 py-0.2 rounded-md shrink-0">
                          {category.itemCount || 20}+ items
                        </span>
                      </div>

                      {/* Subcategory Pills */}
                      {category.subcategories && category.subcategories.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1.5">
                          {category.subcategories
                            .filter((s) => s !== 'All')
                            .slice(0, 4)
                            .map((sub) => (
                              <span
                                key={sub}
                                className="text-[9.5px] font-semibold text-stone-600 bg-stone-100 px-1.5 py-0.5 rounded-md"
                              >
                                {sub}
                              </span>
                            ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action arrow button */}
                  <div className="shrink-0 flex items-center gap-1 text-xs font-bold text-amber-600 group-hover:text-amber-700 pr-1">
                    <span className="hidden sm:inline">Browse</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.2] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Empty State when search returns no match */}
        {filteredCategories.length === 0 && (
          <div className="bg-white rounded-2xl border border-stone-200/80 p-8 text-center my-6 shadow-xs">
            <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-3 text-amber-600">
              <Search className="w-6 h-6 stroke-[2]" />
            </div>
            <h3 className="text-base font-extrabold text-stone-900 mb-1">
              No categories found
            </h3>
            <p className="text-xs text-stone-500 max-w-xs mx-auto mb-4">
              We couldn't find any bag category matching "{searchQuery}". Try searching for backpacks, duffel, or trolley bags.
            </p>
            <button
              id="categories-reset-all-btn"
              onClick={() => {
                setSearchQuery('');
                setSelectedTag('all');
              }}
              className="bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              View All Categories
            </button>
          </div>
        )}
      </div>

      {/* Bottom Promo / Feature Highlight Banner */}
      <div className="px-5 mt-6">
        <div
          id="categories-custom-explore-card"
          onClick={() => onSelectCategory('all')}
          className="bg-gradient-to-r from-stone-900 via-stone-800 to-stone-950 text-white rounded-2xl p-4 shadow-sm border border-stone-800 flex items-center justify-between cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <SlidersHorizontal className="w-5 h-5 stroke-[2]" />
            </div>
            <div>
              <h4 className="text-xs font-black tracking-tight text-white flex items-center gap-1.5">
                <span>View All Bag Styles</span>
                <span className="text-[9.5px] bg-amber-500 text-stone-950 px-1.5 py-0.2 rounded font-extrabold">
                  ALL ({totalItemsCount})
                </span>
              </h4>
              <p className="text-[10.5px] text-stone-400 mt-0.5">
                Explore the complete 3BS Bags catalogue with advanced filters
              </p>
            </div>
          </div>

          <div className="w-7 h-7 rounded-full bg-white/10 group-hover:bg-amber-500 group-hover:text-stone-950 text-stone-300 flex items-center justify-center transition-colors shrink-0">
            <ChevronRight className="w-4 h-4 stroke-[2.5]" />
          </div>
        </div>
      </div>
    </div>
  );
};
