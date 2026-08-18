export interface ProductColor {
  name: string;
  hex: string;
  bgClass?: string;
}

export interface ProductFeature {
  icon: string;
  title: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  subCategory?: string;
  price: number;
  originalPrice: number;
  discount: number; // percentage, e.g. 39
  rating: number;
  reviewsCount: number;
  description: string;
  selectedColor?: string;
  colors: ProductColor[];
  features: ProductFeature[];
  images: string[];
  inStock: boolean;
  isTopPick?: boolean;
  isBestSelling?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  itemCount: number;
  image: string;
  subcategories: string[];
}

export type OrderStatus = 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Returned';

export interface OrderItem {
  id: string;
  orderNumber: string;
  date: string;
  time: string;
  status: OrderStatus;
  productName: string;
  productImage: string;
  color: string;
  quantity: number;
  totalPrice: number;
  estimatedDelivery?: string;
  courier?: string;
  deliveredDate?: string;
  returnDate?: string;
  canCancel: boolean;
}

export interface CartItem {
  product: Product;
  color: ProductColor;
  quantity: number;
}

export type AddressType = 'House' | 'Shop';

export interface AddressItem {
  id: string;
  name: string;
  phone: string;
  alternatePhone?: string;
  houseOrShopNumber: string;
  areaLocality: string;
  city: string;
  state: string;
  pincode: string;
  type: AddressType;
  isDefault?: boolean;
}

export interface AppSettings {
  pushNotifications: boolean;
  language: 'English' | 'Malayalam';
  darkMode: 'Auto (System)' | 'Light' | 'Dark';
}

export interface UserProfile {
  name: string;
  firstName?: string;
  lastName?: string;
  gender?: 'Men' | 'Women' | 'Other';
  email: string;
  isEmailVerified?: boolean;
  phone: string;
  isPhoneVerified?: boolean;
  avatarUrl?: string;
  ordersCount: number;
  wishlistCount: number;
  address?: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  addresses?: AddressItem[];
  settings?: AppSettings;
}

export interface PurchaseBill {
  id: string;
  billNumber: string;
  date: string;
  items: { name: string; qty: number; price: number }[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: string;
  status?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  isRead?: boolean;
  type: 'order' | 'discount' | 'system' | 'promo' | 'delivery';
}
