import React, { useState } from 'react';
import { DeviceFrame } from './components/common/DeviceFrame';
import { BottomNav } from './components/common/BottomNav';
import { HomeScreen } from './components/home/HomeScreen';
import { CategoriesScreen } from './components/categories/CategoriesScreen';
import { ProductListScreen } from './components/products/ProductListScreen';
import { ProductDetailScreen } from './components/products/ProductDetailScreen';
import { OrdersScreen } from './components/orders/OrdersScreen';
import { ProfileScreen } from './components/profile/ProfileScreen';
import { LoginScreen } from './components/auth/LoginScreen';
import { SignupScreen } from './components/auth/SignupScreen';
import { ForgotPasswordScreen } from './components/auth/ForgotPasswordScreen';
import { CartDrawer } from './components/cart/CartDrawer';
import { CheckoutModal } from './components/cart/CheckoutModal';
import { WishlistDrawer } from './components/wishlist/WishlistDrawer';
import { NotificationsDrawer } from './components/notifications/NotificationsDrawer';
import { BillsModal } from './components/profile/BillsModal';
import { DeliveryAddressModal } from './components/profile/DeliveryAddressModal';
import { SettingsModal } from './components/profile/SettingsModal';
import { EditProfileModal } from './components/profile/EditProfileModal';
import { StaticInfoModal } from './components/common/StaticInfoModal';

import {
  MOCK_PRODUCTS,
  MOCK_CATEGORIES,
  MOCK_ORDERS,
  MOCK_USER,
  MOCK_NOTIFICATIONS,
} from './data/mockData';
import { Product, ProductColor, CartItem, OrderItem, UserProfile, AppSettings } from './types';

type ScreenView =
  | 'home'
  | 'categories'
  | 'orders'
  | 'profile'
  | 'product-list'
  | 'product-detail'
  | 'auth-login'
  | 'auth-signup'
  | 'auth-forgot';

export default function App() {
  // Navigation State
  const [currentScreen, setCurrentScreen] = useState<ScreenView>('home');
  const [activeTab, setActiveTab] = useState<'home' | 'categories' | 'orders' | 'profile'>('home');
  const [selectedCategorySlug, setSelectedCategorySlug] = useState('backpacks');
  const [selectedProduct, setSelectedProduct] = useState<Product>(MOCK_PRODUCTS[0]);
  const [ordersFilter, setOrdersFilter] = useState('All Orders');

  // App Data State
  const [products] = useState<Product[]>(MOCK_PRODUCTS);
  const [categories] = useState(MOCK_CATEGORIES);
  const [orders, setOrders] = useState<OrderItem[]>(MOCK_ORDERS);
  const [user, setUser] = useState<UserProfile>(MOCK_USER);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  // Cart & Wishlist State
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      product: MOCK_PRODUCTS[0],
      color: MOCK_PRODUCTS[0].colors[0],
      quantity: 1,
    },
  ]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([
    MOCK_PRODUCTS[0].id,
    MOCK_PRODUCTS[1].id,
    MOCK_PRODUCTS[4].id,
  ]);

  // Drawers & Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [directBuyItem, setDirectBuyItem] = useState<{ product: Product; color: ProductColor; quantity: number } | null>(null);
  const [isBillsOpen, setIsBillsOpen] = useState(false);
  const [isDeliveryAddressOpen, setIsDeliveryAddressOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [staticModalInfo, setStaticModalInfo] = useState<{ title: string; content: string } | null>(null);

  // Computed Cart metrics
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  // Navigation Handlers
  const handleTabChange = (tab: 'home' | 'categories' | 'orders' | 'profile') => {
    setActiveTab(tab);
    setCurrentScreen(tab);
  };

  const handleSelectCategory = (categorySlug: string) => {
    setSelectedCategorySlug(categorySlug);
    setCurrentScreen('product-list');
  };

  const handleOpenProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentScreen('product-detail');
  };

  const handleOpenProductByName = (productName: string) => {
    const q = productName.toLowerCase();
    const found =
      products.find(
        (p) =>
          p.name.toLowerCase() === q ||
          q.includes(p.name.toLowerCase()) ||
          p.name.toLowerCase().includes(q)
      ) || products[0];
    setSelectedProduct(found);
    setCurrentScreen('product-detail');
  };

  const handleToggleWishlist = (productId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleAddToCart = (product: Product, color?: ProductColor, quantity = 1) => {
    const chosenColor = color || product.colors[0] || { name: 'Black', hex: '#111827' };
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.color.name === chosenColor.name
      );
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        };
        return next;
      }
      return [...prev, { product, color: chosenColor, quantity }];
    });
  };

  const handleBuyNow = (product: Product, color?: ProductColor, quantity = 1) => {
    const chosenColor = color || product.colors[0] || { name: 'Black', hex: '#111827' };
    setDirectBuyItem({ product, color: chosenColor, quantity });
    setIsCheckoutOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, colorName: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.color.name === colorName) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleSetCartExactQuantity = (productId: string, colorName: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveCartItem(productId, colorName);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.product.id === productId && item.color.name === colorName) {
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const handleRemoveCartItem = (productId: string, colorName: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.color.name === colorName))
    );
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setDirectBuyItem(null);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = (newOrder: OrderItem) => {
    setOrders((prev) => [newOrder, ...prev]);
    if (!directBuyItem) {
      setCartItems([]);
    }
    setDirectBuyItem(null);
    // Switch to Orders screen
    setActiveTab('orders');
    setCurrentScreen('orders');
  };

  const handleCancelOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: 'Returned' as const,
              returnDate: 'Today (Cancelled by customer)',
              canCancel: false,
            }
          : o
      )
    );
  };

  const handleBuyAgain = (productName: string) => {
    const prod = products.find((p) => p.name === productName) || products[0];
    handleAddToCart(prod, prod.colors[0], 1);
    setIsCartOpen(true);
  };

  const handleOpenOrdersWithFilter = (statusFilter: string) => {
    setOrdersFilter(statusFilter);
    setActiveTab('orders');
    setCurrentScreen('orders');
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleSaveSettings = (newSettings: AppSettings) => {
    setUser((prev) => ({
      ...prev,
      settings: newSettings,
    }));
  };

  const isAuthScreen =
    currentScreen === 'auth-login' ||
    currentScreen === 'auth-signup' ||
    currentScreen === 'auth-forgot';

  return (
    <DeviceFrame>
      {/* Main View Container */}
      <main className="w-full h-full min-h-screen bg-[#FAFAFA]">
        {currentScreen === 'home' && (
          <HomeScreen
            products={products}
            categories={categories}
            cartCount={totalCartCount}
            wishlistCount={wishlistIds.length}
            notificationsCount={unreadNotificationsCount}
            onSelectCategory={handleSelectCategory}
            onOpenProduct={handleOpenProduct}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenWishlist={() => setIsWishlistOpen(true)}
            onOpenNotifications={() => setIsNotificationsOpen(true)}
            onViewAllProducts={() => {
              setSelectedCategorySlug('all');
              setCurrentScreen('product-list');
            }}
          />
        )}

        {currentScreen === 'categories' && (
          <CategoriesScreen
            categories={categories}
            cartCount={totalCartCount}
            wishlistCount={wishlistIds.length}
            notificationsCount={unreadNotificationsCount}
            onSelectCategory={handleSelectCategory}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenWishlist={() => setIsWishlistOpen(true)}
            onOpenNotifications={() => setIsNotificationsOpen(true)}
          />
        )}

        {currentScreen === 'product-list' && (
          <ProductListScreen
            categorySlug={selectedCategorySlug}
            categories={categories}
            products={products}
            wishlistIds={wishlistIds}
            cartCount={totalCartCount}
            onBack={() => {
              setActiveTab('categories');
              setCurrentScreen('categories');
            }}
            onSelectProduct={handleOpenProduct}
            onToggleWishlist={handleToggleWishlist}
            onOpenCart={() => setIsCartOpen(true)}
          />
        )}

        {currentScreen === 'product-detail' && selectedProduct && (
          <ProductDetailScreen
            product={selectedProduct}
            allProducts={products}
            isWishlisted={wishlistIds.includes(selectedProduct.id)}
            cartCount={totalCartCount}
            onBack={() => setCurrentScreen(activeTab)}
            onToggleWishlist={handleToggleWishlist}
            onOpenCart={() => setIsCartOpen(true)}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onSelectProduct={handleOpenProduct}
          />
        )}

        {currentScreen === 'orders' && (
          <OrdersScreen
            orders={orders}
            cartCount={totalCartCount}
            initialFilter={ordersFilter}
            onBack={() => {
              setActiveTab('home');
              setCurrentScreen('home');
            }}
            onOpenCart={() => setIsCartOpen(true)}
            onCancelOrder={handleCancelOrder}
            onBuyAgain={handleBuyAgain}
            onOpenProductByName={handleOpenProductByName}
          />
        )}

        {currentScreen === 'profile' && (
          <ProfileScreen
            user={user}
            cartCount={totalCartCount}
            notificationsCount={unreadNotificationsCount}
            wishlistCount={wishlistIds.length}
            ordersCount={orders.length}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenNotifications={() => setIsNotificationsOpen(true)}
            onOpenWishlist={() => setIsWishlistOpen(true)}
            onOpenOrdersWithFilter={handleOpenOrdersWithFilter}
            onOpenBills={() => setIsBillsOpen(true)}
            onOpenSupport={() =>
              setStaticModalInfo({
                title: '24/7 Customer Support',
                content:
                  'We are here to help you 24x7 with your bag purchases, deliveries, and warranty inquiries.\n\n📞 Toll Free: 1800-3BS-BAGS (1800-327-2247)\n✉️ Email: support@3bsbags.com\n💬 WhatsApp Support: +91 98765 43210\n📍 Bengaluru Central Office: MG Road, Bengaluru - 560001',
              })
            }
            onOpenDeliveryAddress={() => setIsDeliveryAddressOpen(true)}
            onOpenSettings={() => setIsSettingsOpen(true)}
            onOpenEditProfile={() => setIsEditProfileOpen(true)}
            onOpenStaticModal={(title, content) => setStaticModalInfo({ title, content })}
            onLogout={() => setCurrentScreen('auth-login')}
          />
        )}

        {currentScreen === 'auth-login' && (
          <LoginScreen
            onLoginSuccess={(email) => {
              setUser((prev) => ({ ...prev, email }));
              setActiveTab('home');
              setCurrentScreen('home');
            }}
            onNavigateToSignup={() => setCurrentScreen('auth-signup')}
            onNavigateToForgotPassword={() => setCurrentScreen('auth-forgot')}
          />
        )}

        {currentScreen === 'auth-signup' && (
          <SignupScreen
            onSignupSuccess={(newUser) => {
              setUser((prev) => ({
                ...prev,
                name: newUser.name,
                email: newUser.email,
                phone: newUser.phone,
              }));
              setActiveTab('home');
              setCurrentScreen('home');
            }}
            onNavigateToLogin={() => setCurrentScreen('auth-login')}
            onBack={() => setCurrentScreen('auth-login')}
          />
        )}

        {currentScreen === 'auth-forgot' && (
          <ForgotPasswordScreen
            onNavigateToLogin={() => setCurrentScreen('auth-login')}
            onBack={() => setCurrentScreen('auth-login')}
          />
        )}
      </main>

      {/* Global Bottom Navigation (Visible on Main Screens) */}
      {!isAuthScreen && currentScreen !== 'product-detail' && (
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      )}

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        cartItems={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleProceedToCheckout}
        onSetExactQuantity={handleSetCartExactQuantity}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        cartItems={cartItems}
        directBuyItem={directBuyItem}
        user={user}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderSuccess={handleOrderSuccess}
        onOpenDeliveryAddress={() => setIsDeliveryAddressOpen(true)}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        wishlistProducts={products.filter((p) => wishlistIds.includes(p.id))}
        onClose={() => setIsWishlistOpen(false)}
        onRemoveWishlist={handleToggleWishlist}
        onAddToCart={(p) => {
          handleAddToCart(p);
          setIsWishlistOpen(false);
          setIsCartOpen(true);
        }}
        onOpenProduct={handleOpenProduct}
      />

      {/* Notifications Drawer */}
      <NotificationsDrawer
        isOpen={isNotificationsOpen}
        notifications={notifications}
        onClose={() => setIsNotificationsOpen(false)}
        onMarkAllAsRead={handleMarkAllNotificationsRead}
      />

      {/* Purchase Bills Modal */}
      <BillsModal
        isOpen={isBillsOpen}
        orders={orders}
        onClose={() => setIsBillsOpen(false)}
      />

      {/* Delivery Address Modal */}
      <DeliveryAddressModal
        isOpen={isDeliveryAddressOpen}
        user={user}
        onClose={() => setIsDeliveryAddressOpen(false)}
        onSaveUser={(updated) => setUser((prev) => ({ ...prev, ...updated }))}
      />

      {/* App Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        user={user}
        onClose={() => setIsSettingsOpen(false)}
        onSaveSettings={handleSaveSettings}
      />

      {/* Edit Profile Modal */}
      <EditProfileModal
        isOpen={isEditProfileOpen}
        user={user}
        onClose={() => setIsEditProfileOpen(false)}
        onSave={(updated) => setUser((prev) => ({ ...prev, ...updated }))}
      />

      {/* Static Info / Terms Modal */}
      {staticModalInfo && (
        <StaticInfoModal
          isOpen={true}
          title={staticModalInfo.title}
          content={staticModalInfo.content}
          onClose={() => setStaticModalInfo(null)}
        />
      )}
    </DeviceFrame>
  );
}
