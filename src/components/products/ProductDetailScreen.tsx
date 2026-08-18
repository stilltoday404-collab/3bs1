import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  Heart,
  Share2,
  Star,
  Droplets,
  Laptop,
  Shield,
  Sparkles,
  Plus,
  Minus,
  ShoppingCart,
  Truck,
  RotateCcw,
  ShieldCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Calculator,
  Grid3X3,
} from 'lucide-react';
import { Product, ProductColor } from '../../types';
import { QuantityKeypad } from '../common/QuantityKeypad';

interface ProductDetailScreenProps {
  product: Product;
  allProducts?: Product[];
  wishlistIds?: string[];
  isWishlisted: boolean;
  onBack: () => void;
  onToggleWishlist: (productId: string, e?: React.MouseEvent) => void;
  onAddToCart: (product: Product, color: ProductColor, quantity: number) => void;
  onBuyNow: (product: Product, color: ProductColor, quantity: number) => void;
  onSelectProduct?: (product: Product) => void;
}

export const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({
  product,
  allProducts = [],
  wishlistIds = [],
  isWishlisted,
  onBack,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onSelectProduct,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<ProductColor>(
    product.colors[0] || { name: 'Black', hex: '#111827' }
  );
  const [quantity, setQuantity] = useState(1);
  const [isKeypadOpen, setIsKeypadOpen] = useState(false);
  const [addedToast, setAddedToast] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);

  // Touch slide / drag tracking state
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const isDragging = useRef(false);

  // Scroll to top when product changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveImageIndex(0);
    if (product.colors && product.colors.length > 0) {
      setSelectedColor(product.colors[0]);
    }
  }, [product.id]);

  const images =
    product.images && product.images.length > 0
      ? product.images
      : ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80'];

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // Touch handlers for swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 40;

    if (distance > minSwipeDistance) {
      // Swiped Left -> Next Image
      handleNextImage();
    } else if (distance < -minSwipeDistance) {
      // Swiped Right -> Prev Image
      handlePrevImage();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Mouse handlers for desktop slide drag
  const handleMouseDown = (e: React.MouseEvent) => {
    touchStartX.current = e.clientX;
    isDragging.current = true;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    touchEndX.current = e.clientX;
  };

  const handleMouseUp = () => {
    if (!isDragging.current || !touchStartX.current || !touchEndX.current) {
      isDragging.current = false;
      return;
    }
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 40) {
      handleNextImage();
    } else if (distance < -40) {
      handlePrevImage();
    }
    isDragging.current = false;
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: product.name,
          text: `Check out ${product.name} on 3BS Bags for only ₹${product.price}!`,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2000);
    }
  };

  const handleAddToCart = () => {
    onAddToCart(product, selectedColor, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  const getFeatureIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'water':
        return <Droplets className="w-5 h-5 text-stone-800 stroke-[1.8]" />;
      case 'laptop':
        return <Laptop className="w-5 h-5 text-stone-800 stroke-[1.8]" />;
      case 'shield':
        return <Shield className="w-5 h-5 text-stone-800 stroke-[1.8]" />;
      default:
        return <Sparkles className="w-5 h-5 text-stone-800 stroke-[1.8]" />;
    }
  };

  // Filter other bags for the bottom recommendations section
  const otherBags = allProducts.filter((p) => p.id !== product.id);

  return (
    <div className="pb-28 pt-2 text-stone-900 bg-white min-h-screen">
      {/* Toast feedback */}
      {addedToast && (
        <div className="fixed top-12 left-1/2 -translate-x-1/2 z-50 bg-stone-900 text-white px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 shadow-lg">
          <Check className="w-4 h-4 text-green-400" />
          Added {quantity} item(s) to cart!
        </div>
      )}

      {copiedToast && (
        <div className="fixed top-12 left-1/2 -translate-x-1/2 z-50 bg-stone-900 text-white px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 shadow-lg">
          <Check className="w-4 h-4 text-green-400" />
          Link copied to clipboard!
        </div>
      )}

      {/* Top Header */}
      <header className="px-5 py-2.5 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-md z-30">
        <button
          id="product-detail-back"
          onClick={onBack}
          className="p-1.5 -ml-1.5 text-stone-900 hover:text-amber-500 transition-colors"
          aria-label="Back"
        >
          <ArrowLeft className="w-6 h-6 stroke-[2.2]" />
        </button>

        <div className="flex items-center gap-3">
          <button
            id="product-detail-wishlist"
            onClick={(e) => onToggleWishlist(product.id, e)}
            className="p-1.5 text-stone-900 hover:text-amber-500 transition-colors"
            aria-label="Wishlist"
          >
            <Heart
              className={`w-6 h-6 ${
                isWishlisted ? 'fill-red-500 text-red-500 stroke-red-500' : 'stroke-[2]'
              }`}
            />
          </button>

          <button
            id="product-detail-share"
            onClick={handleShare}
            className="p-1.5 text-stone-900 hover:text-amber-500 transition-colors"
            aria-label="Share"
          >
            <Share2 className="w-6 h-6 stroke-[2]" />
          </button>
        </div>
      </header>

      {/* Touch-Slide Main Image Stage */}
      <div className="px-5 mt-1">
        <div
          id="product-image-carousel"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          className="relative w-full aspect-[4/3.2] rounded-2xl bg-gradient-to-b from-stone-100 to-[#F2EDE8] overflow-hidden border border-stone-200/60 shadow-xs flex items-center justify-center p-4 select-none cursor-grab active:cursor-grabbing group"
        >
          <img
            src={images[activeImageIndex]}
            alt={`${product.name} photo ${activeImageIndex + 1}`}
            className="w-full h-full object-contain mix-blend-multiply drop-shadow-md transition-all duration-300 pointer-events-none"
          />

          {/* 1/6 indicator pill */}
          <div className="absolute bottom-3 right-3 bg-stone-900/80 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-1 rounded-md shadow-xs">
            {activeImageIndex + 1}/{images.length}
          </div>

          {/* Dot Pagination indicators */}
          {images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-white/70 backdrop-blur-xs px-2 py-1 rounded-full">
              {images.map((_, idx) => (
                <div
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImageIndex(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    activeImageIndex === idx ? 'w-4 bg-stone-900' : 'w-1.5 bg-stone-400'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Thumbnail indicators */}
        {images.length > 1 && (
          <div className="flex items-center gap-2 mt-3 overflow-x-auto no-scrollbar py-1">
            {images.map((img, idx) => (
              <button
                key={idx}
                id={`thumb-${idx}`}
                onClick={() => setActiveImageIndex(idx)}
                className={`w-12 h-12 rounded-xl border-2 overflow-hidden shrink-0 bg-stone-100 p-1 transition-all ${
                  activeImageIndex === idx
                    ? 'border-amber-500 shadow-xs scale-105'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-contain mix-blend-multiply" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Title & Reviews */}
      <div className="px-5 mt-4">
        <h1 className="text-xl font-extrabold text-stone-900 tracking-tight">{product.name}</h1>

        <div className="flex items-center gap-1.5 mt-1.5">
          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          <span className="text-xs font-bold text-stone-900">{product.rating}</span>
          <span className="text-xs text-stone-500">({product.reviewsCount} reviews)</span>
        </div>

        {/* Pricing */}
        <div className="flex items-center gap-2.5 mt-3">
          <span className="text-2xl font-black text-stone-950">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <span className="text-sm font-semibold text-stone-500 line-through">
            ₹{product.originalPrice.toLocaleString('en-IN')}
          </span>
          <span className="text-xs font-extrabold bg-amber-400 text-stone-950 px-2 py-0.5 rounded-xs">
            {product.discount}% OFF
          </span>
        </div>

        {/* Description */}
        <p className="text-xs text-stone-600 font-normal leading-relaxed mt-2.5">
          {product.description}
        </p>
      </div>

      {/* Color Selection */}
      <div className="px-5 mt-5">
        <h3 className="text-xs font-bold text-stone-900">
          Color: <span className="font-normal text-stone-700">{selectedColor.name}</span>
        </h3>

        <div className="flex items-center gap-3 mt-2.5">
          {product.colors.map((color) => {
            const isSelected = selectedColor.name === color.name;
            return (
              <button
                key={color.name}
                id={`color-swatch-${color.name.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setSelectedColor(color)}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform ${
                  isSelected ? 'ring-2 ring-stone-900 ring-offset-2 scale-105' : 'hover:scale-105'
                }`}
                style={{ backgroundColor: color.hex }}
                aria-label={color.name}
              />
            );
          })}
        </div>
      </div>

      {/* Features Grid (4 Columns) */}
      <div className="px-5 mt-5">
        <h3 className="text-xs font-bold text-stone-900 mb-2.5">Features</h3>
        <div className="grid grid-cols-4 gap-2">
          {product.features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-stone-50 border border-stone-200/80 rounded-xl p-2.5 flex flex-col items-center justify-center text-center aspect-[1/1.05]"
            >
              <div className="mb-1.5">{getFeatureIcon(feature.icon)}</div>
              <span className="text-[9.5px] font-semibold text-stone-700 leading-tight">
                {feature.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quantity & Number Pad Keyboard Section */}
      <div className="px-5 mt-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold text-stone-900">Quantity</h3>
          <span className="text-[11px] text-stone-500 font-medium">Buy any amount</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Stepper Control */}
          <div className="inline-flex items-center bg-stone-50 border border-stone-200 rounded-xl p-1 shadow-2xs">
            <button
              id="qty-decrement"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-9 h-9 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-stone-700 hover:bg-stone-100 active:scale-95 transition-all cursor-pointer"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>

            {/* Tap Quantity to Open Keypad */}
            <button
              id="qty-display-btn"
              onClick={() => setIsKeypadOpen(true)}
              className="min-w-[48px] px-2 text-center text-sm font-black text-stone-950 hover:bg-amber-100/60 rounded-md py-1.5 transition-colors cursor-pointer"
              title="Click to open Number Pad Keyboard"
            >
              {quantity}
            </button>

            <button
              id="qty-increment"
              onClick={() => setQuantity(quantity + 1)}
              className="w-9 h-9 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-stone-700 hover:bg-stone-100 active:scale-95 transition-all cursor-pointer"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>

          {/* Dedicated Number Pad Keyboard Button */}
          <button
            id="open-numberpad-btn"
            onClick={() => setIsKeypadOpen(true)}
            className="flex-1 flex items-center justify-center gap-2 text-xs font-bold text-stone-900 bg-amber-50 hover:bg-amber-100 border border-amber-300/90 py-2.5 px-3 rounded-xl transition-all shadow-2xs active:scale-[0.98] cursor-pointer"
          >
            <Grid3X3 className="w-4 h-4 text-amber-600 stroke-[2.2]" />
            <span>Enter Quantity (Number Pad)</span>
          </button>
        </div>

        {/* Calculated Total for Current Quantity */}
        <div className="mt-2.5 text-xs text-stone-600 font-medium flex items-center justify-between bg-stone-50/70 border border-stone-200/60 rounded-xl px-3 py-1.5">
          <span>Total for {quantity} bag{quantity > 1 ? 's' : ''}:</span>
          <span className="font-extrabold text-stone-950 text-sm">₹{(product.price * quantity).toLocaleString('en-IN')}</span>
        </div>
      </div>

      {/* Dual CTA Buttons */}
      <div className="px-5 mt-5 grid grid-cols-2 gap-3">
        <button
          id="add-to-cart-button"
          onClick={handleAddToCart}
          className="w-full bg-white hover:bg-amber-50 text-stone-900 border border-amber-400 font-bold text-xs py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xs transition-all active:scale-[0.98]"
        >
          <ShoppingCart className="w-4 h-4 stroke-[2.2]" />
          <span>ADD TO CART</span>
        </button>

        <button
          id="buy-now-button"
          onClick={() => onBuyNow(product, selectedColor, quantity)}
          className="w-full bg-amber-400 hover:bg-amber-500 text-stone-950 font-black text-xs py-3.5 px-4 rounded-xl flex items-center justify-center shadow-xs transition-all active:scale-[0.98] tracking-wider uppercase"
        >
          BUY NOW
        </button>
      </div>

      {/* Perks Strip */}
      <div className="px-5 mt-5">
        <div className="grid grid-cols-3 gap-2 bg-[#F9FAFB] rounded-xl p-3 border border-stone-200/80">
          <div className="flex flex-col items-center text-center">
            <div className="p-1 rounded-md text-stone-800 mb-1">
              <Truck className="w-4 h-4 stroke-[2]" />
            </div>
            <p className="text-[10.5px] font-bold text-stone-900 leading-none">Free Delivery</p>
            <p className="text-[9px] text-stone-600 mt-0.5">On all orders</p>
          </div>
          <div className="flex flex-col items-center text-center border-x border-stone-200 px-1">
            <div className="p-1 rounded-md text-stone-800 mb-1">
              <RotateCcw className="w-4 h-4 stroke-[2]" />
            </div>
            <p className="text-[10.5px] font-bold text-stone-900 leading-none">7 Days Return</p>
            <p className="text-[9px] text-stone-600 mt-0.5">Easy returns</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="p-1 rounded-md text-stone-800 mb-1">
              <ShieldCheck className="w-4 h-4 stroke-[2]" />
            </div>
            <p className="text-[10.5px] font-bold text-stone-900 leading-none">Secure Payment</p>
            <p className="text-[9px] text-stone-600 mt-0.5">100% safe</p>
          </div>
        </div>
      </div>

      {/* Scroll Down: Similar Bags / More from 3BS Section */}
      {otherBags.length > 0 && (
        <section className="px-5 mt-8 pt-6 border-t border-stone-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-extrabold text-stone-900 tracking-tight">
                More Bags You'll Love
              </h2>
              <p className="text-[11px] text-stone-500 mt-0.5">
                Explore trending designs from 3BS collection
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {otherBags.slice(0, 6).map((item) => {
              const itemWishlisted = wishlistIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  id={`recommended-bag-${item.id}`}
                  onClick={() => {
                    if (onSelectProduct) {
                      onSelectProduct(item);
                    }
                  }}
                  className="bg-[#FAFAFA] rounded-2xl p-3 border border-stone-200/80 shadow-xs cursor-pointer group hover:border-amber-300 hover:shadow-sm transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-square w-full rounded-xl bg-white overflow-hidden flex items-center justify-center p-2 mb-2.5">
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-200"
                    />
                    <button
                      id={`rec-wishlist-${item.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(item.id, e);
                      }}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 backdrop-blur-xs text-stone-700 hover:text-red-500 shadow-xs transition-colors"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${
                          itemWishlisted ? 'fill-red-500 text-red-500' : 'stroke-[2]'
                        }`}
                      />
                    </button>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-stone-900 truncate leading-snug">
                      {item.name}
                    </h4>

                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-sm font-extrabold text-stone-950">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[11px] text-stone-500 line-through">
                        ₹{item.originalPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[9px] font-bold bg-amber-400 text-stone-950 px-1 py-0.5 rounded-xs ml-auto">
                        {item.discount}% OFF
                      </span>
                    </div>

                    <div className="flex items-center gap-1 mt-1.5 text-stone-800">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span className="text-[11px] font-semibold text-stone-800">{item.rating}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* On-Screen Number Pad Keyboard Modal */}
      <QuantityKeypad
        isOpen={isKeypadOpen}
        initialQuantity={quantity}
        unitPrice={product.price}
        productName={product.name}
        onClose={() => setIsKeypadOpen(false)}
        onApply={(newQty) => setQuantity(newQty)}
      />
    </div>
  );
};
