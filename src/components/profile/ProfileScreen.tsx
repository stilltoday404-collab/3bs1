import React from 'react';
import {
  Settings,
  ShoppingBag,
  Bell,
  User,
  Heart,
  Package,
  CheckSquare,
  Truck,
  CheckCircle2,
  RotateCcw,
  FileText,
  ChevronRight,
  Headphones,
  HelpCircle,
  Shield,
  LogOut,
  MapPin,
  Instagram,
  MessageCircle,
  ExternalLink,
  Edit3,
  Camera,
} from 'lucide-react';
import { Logo } from '../common/Logo';
import { UserProfile } from '../../types';

interface ProfileScreenProps {
  user: UserProfile;
  cartCount: number;
  notificationsCount: number;
  wishlistCount: number;
  ordersCount: number;
  onOpenCart: () => void;
  onOpenNotifications: () => void;
  onOpenWishlist: () => void;
  onOpenOrdersWithFilter: (statusFilter: string) => void;
  onOpenBills: () => void;
  onOpenSupport: () => void;
  onOpenDeliveryAddress: () => void;
  onOpenSettings: () => void;
  onOpenEditProfile: () => void;
  onOpenStaticModal: (title: string, content: string) => void;
  onLogout: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  user,
  cartCount,
  notificationsCount,
  wishlistCount,
  ordersCount,
  onOpenCart,
  onOpenNotifications,
  onOpenWishlist,
  onOpenOrdersWithFilter,
  onOpenBills,
  onOpenSupport,
  onOpenDeliveryAddress,
  onOpenSettings,
  onOpenEditProfile,
  onOpenStaticModal,
  onLogout,
}) => {
  const instagramUrl = "https://www.instagram.com/3bs_bags?igsh=MTBkYXJ5Nmc2ZTV0bA==";
  const whatsappUrl = "https://wa.me/918281598620?text=Hi";

  return (
    <div className="pb-28 pt-2 text-stone-900 bg-[#FAFAFA] min-h-screen">
      {/* Header */}
      <header className="px-5 py-2.5 flex items-center justify-between sticky top-0 bg-[#FAFAFA]/95 backdrop-blur-md z-30">
        <button
          id="profile-settings-button"
          onClick={onOpenSettings}
          className="p-1.5 -ml-1 text-stone-900 hover:text-amber-500 transition-colors cursor-pointer"
          aria-label="Settings"
          title="App Settings"
        >
          <Settings className="w-6 h-6 stroke-[1.9]" />
        </button>

        <Logo size="md" />

        <div className="flex items-center gap-3">
          <button
            id="profile-cart-button"
            onClick={onOpenCart}
            className="relative p-1.5 text-stone-900 hover:text-amber-500 transition-colors cursor-pointer"
            aria-label="Cart"
          >
            <ShoppingBag className="w-6 h-6 stroke-[1.9]" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-1 bg-amber-500 text-stone-950 font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center border border-white">
                {cartCount}
              </span>
            )}
          </button>

          <button
            id="profile-notifications-button"
            onClick={onOpenNotifications}
            className="relative p-1.5 text-stone-900 hover:text-amber-500 transition-colors cursor-pointer"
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

      {/* User Info Card with Uploaded Photo & Edit Profile Action */}
      <div className="px-5 mt-3">
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3.5 min-w-0">
              {/* Profile Avatar / Uploaded Image */}
              <div
                id="profile-avatar-trigger"
                onClick={onOpenEditProfile}
                className="relative cursor-pointer group shrink-0"
                title="Edit profile photo"
              >
                <div className="w-14 h-14 rounded-full bg-amber-50 ring-2 ring-amber-400/80 overflow-hidden flex items-center justify-center text-amber-700 font-black text-lg shadow-xs">
                  {user.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt={user.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  ) : (
                    <span>{user.name ? user.name.slice(0, 2).toUpperCase() : '3BS'}</span>
                  )}
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-amber-500 text-stone-950 rounded-full flex items-center justify-center shadow-xs border border-white">
                  <Camera className="w-2.5 h-2.5 stroke-[2.5]" />
                </div>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h2 className="text-base font-extrabold text-stone-900 leading-tight truncate">
                    {user.name}
                  </h2>
                  {user.gender && (
                    <span className="text-[10px] font-extrabold bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded-md shrink-0">
                      {user.gender === 'Women' ? '👩 Women' : '👨 Men'}
                    </span>
                  )}
                </div>
                <p className="text-xs text-stone-500 mt-0.5 truncate">{user.email}</p>
                <p className="text-xs font-semibold text-stone-700 mt-0.5 flex items-center gap-1.5">
                  <span>🇮🇳 +91 {user.phone}</span>
                  {user.isPhoneVerified && (
                    <span className="text-[9.5px] font-extrabold text-emerald-700 bg-emerald-50 px-1 rounded">
                      ✓ Verified
                    </span>
                  )}
                </p>
              </div>
            </div>

            {/* Edit Profile Button */}
            <button
              id="profile-edit-btn"
              onClick={onOpenEditProfile}
              className="text-xs font-bold text-stone-700 hover:text-amber-600 bg-stone-50 hover:bg-amber-50 border border-stone-200 px-2.5 py-1.5 rounded-xl flex items-center gap-1 transition-all cursor-pointer shrink-0"
              title="Edit Profile"
            >
              <Edit3 className="w-3.5 h-3.5 stroke-[2.2]" />
              <span>Edit</span>
            </button>
          </div>
        </div>
      </div>

      {/* Orders & Wishlist Counts Card */}
      <div className="px-5 mt-3">
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs grid grid-cols-2 divide-x divide-stone-100">
          <button
            id="profile-stat-orders"
            onClick={() => onOpenOrdersWithFilter('All Orders')}
            className="flex items-center justify-center gap-3 py-1 hover:bg-stone-50/50 rounded-xl transition-colors cursor-pointer"
          >
            <div className="text-amber-500">
              <ShoppingBag className="w-5 h-5 stroke-[2]" />
            </div>
            <div className="text-left">
              <span className="text-base font-extrabold text-stone-950 block leading-tight">
                {ordersCount}
              </span>
              <span className="text-xs font-medium text-stone-600">Orders</span>
            </div>
          </button>

          <button
            id="profile-stat-wishlist"
            onClick={onOpenWishlist}
            className="flex items-center justify-center gap-3 py-1 hover:bg-stone-50/50 rounded-xl transition-colors cursor-pointer"
          >
            <div className="text-stone-700">
              <Heart className="w-5 h-5 stroke-[2]" />
            </div>
            <div className="text-left">
              <span className="text-base font-extrabold text-stone-950 block leading-tight">
                {wishlistCount}
              </span>
              <span className="text-xs font-medium text-stone-600">Wishlist</span>
            </div>
          </button>
        </div>
      </div>

      {/* My Orders Quick Status Strip */}
      <div className="px-5 mt-4">
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-3.5">
            <h3 className="text-sm font-bold text-stone-900">My Orders</h3>
            <button
              id="profile-view-all-orders"
              onClick={() => onOpenOrdersWithFilter('All Orders')}
              className="text-xs font-semibold text-amber-600 hover:text-amber-700 flex items-center gap-0.5 cursor-pointer"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5 stroke-[2.2]" />
            </button>
          </div>

          <div className="grid grid-cols-5 gap-1 text-center">
            {[
              { id: 'Pending', label: 'Pending', icon: Package },
              { id: 'Confirmed', label: 'Confirmed', icon: CheckSquare },
              { id: 'Shipped', label: 'Shipped', icon: Truck },
              { id: 'Delivered', label: 'Delivered', icon: CheckCircle2 },
              { id: 'Returns', label: 'Returns', icon: RotateCcw },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  id={`quick-order-${item.id.toLowerCase()}`}
                  onClick={() => onOpenOrdersWithFilter(item.id)}
                  className="flex flex-col items-center justify-center p-1.5 rounded-xl hover:bg-stone-50 active:scale-95 transition-all group cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center text-stone-800 group-hover:text-amber-500 mb-1">
                    <Icon className="w-5 h-5 stroke-[1.8]" />
                  </div>
                  <span className="text-[10.5px] font-medium text-stone-700 group-hover:text-stone-950">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* View My Purchase Bills Card */}
      <div className="px-5 mt-3">
        <div
          id="profile-view-bills-card"
          onClick={onOpenBills}
          className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs flex items-center justify-between cursor-pointer hover:border-amber-300 transition-all"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500">
              <FileText className="w-5 h-5 stroke-[2]" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-stone-900 leading-tight">
                View My Purchase Bills
              </h4>
              <p className="text-[11px] text-stone-500 mt-0.5">
                Download and manage all your purchase bills
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-stone-400 stroke-[2]" />
        </div>
      </div>

      {/* Official Social & Direct Connect (Instagram & WhatsApp) */}
      <div className="px-5 mt-3">
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-extrabold text-stone-900 uppercase tracking-wider">
              Official 3BS Connect
            </h4>
            <span className="text-[10.5px] font-medium text-stone-500">Direct Links</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {/* Instagram Link Button */}
            <a
              id="profile-instagram-link"
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 p-3 rounded-2xl bg-gradient-to-tr from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white shadow-xs hover:shadow-md active:scale-95 transition-all group cursor-pointer"
            >
              <div className="w-8 h-8 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
                <Instagram className="w-5 h-5 text-white stroke-[2.2]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-black block leading-tight">Instagram</span>
                  <ExternalLink className="w-3 h-3 text-white/80 shrink-0" />
                </div>
                <span className="text-[10px] text-white/90 truncate block mt-0.5">@3bs_bags</span>
              </div>
            </a>

            {/* WhatsApp Direct Business Account Button */}
            <a
              id="profile-whatsapp-link"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-white shadow-xs hover:shadow-md active:scale-95 transition-all group cursor-pointer"
            >
              <div className="w-8 h-8 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5 text-white stroke-[2.2]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-black block leading-tight">WhatsApp</span>
                  <ExternalLink className="w-3 h-3 text-white/80 shrink-0" />
                </div>
                <span className="text-[10px] text-white/90 truncate block mt-0.5">8281598620 (Hi)</span>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Profile Links List */}
      <div className="px-5 mt-3">
        <div className="bg-white rounded-2xl border border-stone-200/80 shadow-xs divide-y divide-stone-100 overflow-hidden">
          {[
            {
              id: 'edit-profile',
              title: 'Edit Profile & Details',
              subtitle: 'Photo, Name, Gender, Email & Phone verification',
              icon: User,
              action: onOpenEditProfile,
            },
            {
              id: 'delivery-address',
              title: 'Delivery Address',
              subtitle: 'Manage saved House & Shop addresses',
              icon: MapPin,
              action: onOpenDeliveryAddress,
            },
            {
              id: 'app-settings',
              title: 'Settings',
              subtitle: 'Notifications, Malayalam/English & Dark Mode',
              icon: Settings,
              action: onOpenSettings,
            },
            {
              id: 'customer-support',
              title: 'Customer Support',
              subtitle: '24/7 Helpline & WhatsApp Assistance',
              icon: Headphones,
              action: onOpenSupport,
            },
            {
              id: 'faqs',
              title: 'FAQs',
              subtitle: 'Common bag care & delivery questions',
              icon: HelpCircle,
              action: () =>
                onOpenStaticModal(
                  'Frequently Asked Questions',
                  '1. What is the return policy?\nWe offer a hassle-free 7-day return policy for unused products in original packaging.\n\n2. Are 3BS Bags waterproof?\nYes, our bags are made with high-density water-resistant nylon and waterproof sealed zippers.\n\n3. What is the warranty?\nAll 3BS Bags come with a 1-year brand warranty covering stitch and zipper defects.\n\n4. How do I track my order?\nGo to the Orders tab and tap "Track Order" on any active shipment.'
                ),
            },
            {
              id: 'about-3bs',
              title: 'About 3BS Bags',
              subtitle: 'Crafted for modern lifestyle & travelers',
              icon: ShoppingBag,
              action: () =>
                onOpenStaticModal(
                  'About 3BS Bags',
                  '3BS Bags is a modern lifestyle bag manufacturer specializing in premium everyday backpacks, ergonomic laptop carryalls, executive duffels, and travel luggage.\n\nDesigned for modern creators, professionals, and students across India.\n\nHeadquarters: Bengaluru, India\nSupport: support@3bsbags.com'
                ),
            },
            {
              id: 'terms-conditions',
              title: 'Terms & Conditions',
              subtitle: 'Policies, warranty & payment terms',
              icon: FileText,
              action: () =>
                onOpenStaticModal(
                  'Terms & Conditions',
                  '• Orders are processed within 24 hours.\n• Cash on Delivery available up to ₹5,000.\n• Free shipping on all prepaid orders.\n• Warranty applies only to authentic products purchased via official 3BS Bag channels.'
                ),
            },
            {
              id: 'privacy-policy',
              title: 'Privacy Policy',
              subtitle: 'Data protection and secure checkout',
              icon: Shield,
              action: () =>
                onOpenStaticModal(
                  'Privacy Policy',
                  'Your privacy is paramount. 3BS Bags never sells your personal data. All payment details are processed through encrypted, PCI-DSS compliant banking gateways.'
                ),
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                id={`profile-menu-${item.id}`}
                onClick={item.action}
                className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-stone-50 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-stone-50 border border-stone-100 flex items-center justify-center text-stone-700">
                    <Icon className="w-4 h-4 stroke-[1.9]" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-stone-900 block">
                      {item.title}
                    </span>
                    {item.subtitle && (
                      <span className="text-[10.5px] text-stone-500 block mt-0.5">
                        {item.subtitle}
                      </span>
                    )}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-stone-400 stroke-[2]" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Logout Button */}
      <div className="px-5 mt-4">
        <button
          id="profile-logout-button"
          onClick={onLogout}
          className="w-full bg-white hover:bg-red-50 text-red-600 border border-red-200/80 rounded-2xl py-3.5 px-4 text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 stroke-[2]" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};
