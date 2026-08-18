import { Product, Category, OrderItem, UserProfile, PurchaseBill, NotificationItem } from '../types';

export const INITIAL_USER: UserProfile = {
  name: 'Ashif K',
  firstName: 'Ashif',
  lastName: 'K',
  gender: 'Men',
  email: 'ashifk@email.com',
  isEmailVerified: true,
  phone: '8123456789',
  isPhoneVerified: true,
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
  ordersCount: 12,
  wishlistCount: 8,
  address: {
    street: 'Flat 402, Royal Palms, MG Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    zip: '560001'
  }
};

export const CATEGORIES: Category[] = [
  {
    id: 'backpacks',
    name: 'Backpacks',
    slug: 'backpacks',
    itemCount: 42,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80',
    subcategories: ['All', 'School', 'Laptop', 'Travel', 'Casual']
  },
  {
    id: 'laptop-bags',
    name: 'Laptop Bags',
    slug: 'laptop-bags',
    itemCount: 28,
    image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&auto=format&fit=crop&q=80',
    subcategories: ['All', 'Briefcase', 'Slim', 'Executive', 'Waterproof']
  },
  {
    id: 'duffel-bags',
    name: 'Duffel Bags',
    slug: 'duffel-bags',
    itemCount: 19,
    image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600&auto=format&fit=crop&q=80',
    subcategories: ['All', 'Gym', 'Leather', 'Weekend', 'Large']
  },
  {
    id: 'sling-bags',
    name: 'Sling Bags',
    slug: 'sling-bags',
    itemCount: 31,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop&q=80',
    subcategories: ['All', 'Crossbody', 'Chest Pack', 'Waterproof', 'Mini']
  },
  {
    id: 'trolley-bags',
    name: 'Trolley Bags',
    slug: 'trolley-bags',
    itemCount: 16,
    image: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=600&auto=format&fit=crop&q=80',
    subcategories: ['All', 'Cabin Luggage', 'Check-in', 'Hard Shell', 'Expandable']
  },
  {
    id: 'handbags',
    name: 'Handbags',
    slug: 'handbags',
    itemCount: 35,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80',
    subcategories: ['All', 'Tote Bags', 'Shoulder Bags', 'Satchel', 'Clutch']
  },
  {
    id: 'waist-bags',
    name: 'Waist Bags',
    slug: 'waist-bags',
    itemCount: 22,
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&auto=format&fit=crop&q=80',
    subcategories: ['All', 'Fanny Pack', 'Sport', 'Leather', 'Tactical']
  },
  {
    id: 'wallets',
    name: 'Wallets',
    slug: 'wallets',
    itemCount: 45,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&auto=format&fit=crop&q=80',
    subcategories: ['All', 'Bi-Fold', 'Card Holder', 'Travel Wallet', 'RFID Block']
  }
];

export const PRODUCTS: Product[] = [
  {
    id: '3bs-pro-backpack',
    name: '3BS Pro Backpack',
    category: 'backpacks',
    subCategory: 'Laptop',
    price: 1699,
    originalPrice: 2799,
    discount: 39,
    rating: 4.6,
    reviewsCount: 128,
    description: 'Durable, stylish & spacious backpack for everyday use. Perfect for college, office & travel.',
    colors: [
      { name: 'Black', hex: '#111827' },
      { name: 'Grey', hex: '#4B5563' },
      { name: 'Navy Blue', hex: '#1E3A8A' },
      { name: 'Forest Green', hex: '#2D4A3E' }
    ],
    features: [
      { icon: 'water', title: 'Water Resistant' },
      { icon: 'laptop', title: 'Laptop Compartment' },
      { icon: 'shield', title: 'Premium Quality' },
      { icon: 'bag', title: 'Spacious & Comfortable' }
    ],
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1546938576-6e6a64f317cc?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1577733966973-d680bffd2e80?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1509762774605-f07235a08f1f?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true,
    isTopPick: true,
    isBestSelling: true
  },
  {
    id: '3bs-basic-backpack',
    name: '3BS Basic Backpack',
    category: 'backpacks',
    subCategory: 'School',
    price: 999,
    originalPrice: 1599,
    discount: 38,
    rating: 4.4,
    reviewsCount: 84,
    description: 'Lightweight everyday backpack with ergonomic shoulder straps, water-repellent fabric, and dual side bottle pockets.',
    colors: [
      { name: 'Navy Blue', hex: '#1E3A8A' },
      { name: 'Black', hex: '#111827' },
      { name: 'Maroon', hex: '#7F1D1D' }
    ],
    features: [
      { icon: 'water', title: 'Water Resistant' },
      { icon: 'bag', title: 'Lightweight' },
      { icon: 'shield', title: 'Reinforced Stitches' },
      { icon: 'laptop', title: 'Multi Pockets' }
    ],
    images: [
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1546938576-6e6a64f317cc?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true,
    isBestSelling: true
  },
  {
    id: '3bs-urban-lite',
    name: '3BS Urban Lite',
    category: 'backpacks',
    subCategory: 'Casual',
    price: 1299,
    originalPrice: 2099,
    discount: 38,
    rating: 4.5,
    reviewsCount: 96,
    description: 'Modern textured urban backpack designed for daily commute, college, and casual weekend exploration.',
    colors: [
      { name: 'Grey', hex: '#4B5563' },
      { name: 'Black', hex: '#111827' },
      { name: 'Navy Blue', hex: '#1E3A8A' }
    ],
    features: [
      { icon: 'water', title: 'Water Resistant' },
      { icon: 'laptop', title: '15.6" Laptop Slot' },
      { icon: 'shield', title: 'Anti-Theft Pocket' },
      { icon: 'bag', title: 'Cushioned Back' }
    ],
    images: [
      'https://images.unsplash.com/photo-1577733966973-d680bffd2e80?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true,
    isTopPick: true
  },
  {
    id: '3bs-street-backpack',
    name: '3BS Street Backpack',
    category: 'backpacks',
    subCategory: 'Casual',
    price: 1199,
    originalPrice: 1899,
    discount: 37,
    rating: 4.3,
    reviewsCount: 72,
    description: 'Trendy street-style backpack in forest tones with extra durable zip pulls and deep organizing compartments.',
    colors: [
      { name: 'Green', hex: '#2D4A3E' },
      { name: 'Black', hex: '#111827' },
      { name: 'Tan', hex: '#B45309' }
    ],
    features: [
      { icon: 'water', title: 'Water Repellent' },
      { icon: 'bag', title: '25L Capacity' },
      { icon: 'shield', title: 'Tear Proof Nylon' },
      { icon: 'laptop', title: 'Tablet Sleeve' }
    ],
    images: [
      'https://images.unsplash.com/photo-1509762774605-f07235a08f1f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true
  },
  {
    id: '3bs-college-backpack',
    name: '3BS College Backpack',
    category: 'backpacks',
    subCategory: 'School',
    price: 1099,
    originalPrice: 1799,
    discount: 39,
    rating: 4.6,
    reviewsCount: 110,
    description: 'Vibrant and sturdy crimson backpack built for heavy textbooks, gear, and student mobility.',
    colors: [
      { name: 'Red', hex: '#991B1B' },
      { name: 'Black', hex: '#111827' },
      { name: 'Navy Blue', hex: '#1E3A8A' }
    ],
    features: [
      { icon: 'water', title: 'Splash Resistant' },
      { icon: 'bag', title: 'Triple Layer Stitch' },
      { icon: 'shield', title: 'Padded Straps' },
      { icon: 'laptop', title: 'Organizer Pocket' }
    ],
    images: [
      'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true
  },
  {
    id: '3bs-trek-backpack',
    name: '3BS Trek Backpack',
    category: 'backpacks',
    subCategory: 'Travel',
    price: 1799,
    originalPrice: 2999,
    discount: 40,
    rating: 4.7,
    reviewsCount: 156,
    description: 'Rugged roll-top outdoor backpack with modular buckle compression, ergonomic back air-mesh, and all-weather nylon.',
    colors: [
      { name: 'Matte Black', hex: '#18181B' },
      { name: 'Olive Green', hex: '#3F4E4F' },
      { name: 'Navy Blue', hex: '#1E3A8A' }
    ],
    features: [
      { icon: 'water', title: 'IPX4 Waterproof' },
      { icon: 'bag', title: 'Roll-top 35L' },
      { icon: 'shield', title: 'Heavy Duty Buckles' },
      { icon: 'laptop', title: 'Quick-access Side Zip' }
    ],
    images: [
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true,
    isBestSelling: true
  },
  {
    id: '3bs-urban-backpack',
    name: '3BS Urban Backpack',
    category: 'backpacks',
    subCategory: 'Casual',
    price: 1499,
    originalPrice: 2499,
    discount: 40,
    rating: 4.6,
    reviewsCount: 142,
    description: 'Sleek navy minimalist backpack tailored with clean seam construction and discrete padded laptop shield.',
    colors: [
      { name: 'Navy Blue', hex: '#1E3A8A' },
      { name: 'Black', hex: '#111827' }
    ],
    features: [
      { icon: 'water', title: 'Water Resistant' },
      { icon: 'laptop', title: '15.6" Laptop' },
      { icon: 'shield', title: 'Ergonomic' },
      { icon: 'bag', title: 'Spacious' }
    ],
    images: [
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true,
    isTopPick: true
  },
  {
    id: '3bs-classic-handbag',
    name: '3BS Classic Handbag',
    category: 'handbags',
    subCategory: 'Tote Bags',
    price: 1899,
    originalPrice: 2999,
    discount: 37,
    rating: 4.7,
    reviewsCount: 118,
    description: 'Elegant crafted vegan leather handbag with dual structured top handles, gold accent hardware, and center partition.',
    colors: [
      { name: 'Rich Tan Brown', hex: '#92400E' },
      { name: 'Black Noir', hex: '#111827' },
      { name: 'Blush Beige', hex: '#D4B996' }
    ],
    features: [
      { icon: 'shield', title: 'Premium Vegan Leather' },
      { icon: 'bag', title: 'Triple Compartments' },
      { icon: 'laptop', title: 'Fits 13" iPad/Mac' },
      { icon: 'water', title: 'Scratch Resistant' }
    ],
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true,
    isTopPick: true
  },
  {
    id: '3bs-executive-laptop-bag',
    name: '3BS Executive Laptop Bag',
    category: 'laptop-bags',
    subCategory: 'Executive',
    price: 1599,
    originalPrice: 2499,
    discount: 36,
    rating: 4.8,
    reviewsCount: 94,
    description: 'Ultra-slim professional briefcase bag with luggage strap, plush velvet laptop lining, and detachable shoulder strap.',
    colors: [
      { name: 'Charcoal Grey', hex: '#374151' },
      { name: 'Classic Black', hex: '#111827' }
    ],
    features: [
      { icon: 'laptop', title: 'Padded 16" Sleeve' },
      { icon: 'shield', title: 'Shock Absorbing' },
      { icon: 'water', title: 'Waterproof Zippers' },
      { icon: 'bag', title: 'Trolley Pass-Through' }
    ],
    images: [
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true,
    isBestSelling: true
  },
  {
    id: '3bs-weekend-duffel-bag',
    name: '3BS Weekend Duffel Bag',
    category: 'duffel-bags',
    subCategory: 'Weekend',
    price: 2199,
    originalPrice: 3499,
    discount: 37,
    rating: 4.6,
    reviewsCount: 88,
    description: 'Spacious vintage espresso duffel bag for gym, 3-day travel, or flight carry-on with dedicated shoe compartment.',
    colors: [
      { name: 'Dark Brown Leather', hex: '#451A03' },
      { name: 'Matte Black', hex: '#111827' }
    ],
    features: [
      { icon: 'bag', title: '45L Capacity' },
      { icon: 'shield', title: 'Shoe Compartment' },
      { icon: 'water', title: 'Water Repellent' },
      { icon: 'laptop', title: 'Cabin Approved' }
    ],
    images: [
      'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true
  },
  {
    id: '3bs-crossbody-sling',
    name: '3BS Crossbody Sling Bag',
    category: 'sling-bags',
    subCategory: 'Crossbody',
    price: 899,
    originalPrice: 1499,
    discount: 40,
    rating: 4.5,
    reviewsCount: 76,
    description: 'Compact single-strap sling bag with USB charging port pass-through, key leash, and breathable shoulder cushion.',
    colors: [
      { name: 'Navy Blue', hex: '#1E3A8A' },
      { name: 'Stealth Black', hex: '#111827' }
    ],
    features: [
      { icon: 'bag', title: 'Compact & Handy' },
      { icon: 'shield', title: 'Anti-Theft Hidden Zip' },
      { icon: 'water', title: 'Weather Proof' },
      { icon: 'laptop', title: 'Tablet Slot' }
    ],
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true
  },
  {
    id: '3bs-explorer-trolley',
    name: '3BS Explorer Trolley Bag',
    category: 'trolley-bags',
    subCategory: 'Cabin Luggage',
    price: 3499,
    originalPrice: 5999,
    discount: 42,
    rating: 4.8,
    reviewsCount: 164,
    description: 'Unbreakable polycarbonate hard shell spinner trolley with TSA combination lock and 360° silent glide wheels.',
    colors: [
      { name: 'Deep Navy', hex: '#1E3A8A' },
      { name: 'Gunmetal Silver', hex: '#475569' },
      { name: 'Jet Black', hex: '#111827' }
    ],
    features: [
      { icon: 'shield', title: '100% Polycarbonate' },
      { icon: 'water', title: 'TSA Approved Lock' },
      { icon: 'bag', title: 'Silent 360° Wheels' },
      { icon: 'laptop', title: '5-Year Warranty' }
    ],
    images: [
      'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true
  },
  {
    id: '3bs-sport-waist-bag',
    name: '3BS Sport Waist Bag',
    category: 'waist-bags',
    subCategory: 'Sport',
    price: 699,
    originalPrice: 1199,
    discount: 42,
    rating: 4.4,
    reviewsCount: 65,
    description: 'Ergonomic active waist pack for runners, cycling, and travel with waterproof headphone port.',
    colors: [
      { name: 'Onyx Black', hex: '#111827' }
    ],
    features: [
      { icon: 'water', title: 'Sweat Resistant' },
      { icon: 'shield', title: 'Reflective Accents' },
      { icon: 'bag', title: 'Elastic Strap' },
      { icon: 'laptop', title: 'Card Holder' }
    ],
    images: [
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true
  },
  {
    id: '3bs-leather-wallet',
    name: '3BS Leather Bi-Fold Wallet',
    category: 'wallets',
    subCategory: 'Bi-Fold',
    price: 599,
    originalPrice: 999,
    discount: 40,
    rating: 4.7,
    reviewsCount: 198,
    description: 'Slim genuine top-grain leather wallet equipped with RFID blocking shielding, 8 card slots, and dual currency slots.',
    colors: [
      { name: 'Midnight Black', hex: '#111827' },
      { name: 'Vintage Brown', hex: '#78350F' }
    ],
    features: [
      { icon: 'shield', title: 'RFID Blocking' },
      { icon: 'bag', title: 'Top-Grain Leather' },
      { icon: 'water', title: 'Slim Profile' },
      { icon: 'laptop', title: 'Gift Box Included' }
    ],
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&auto=format&fit=crop&q=80'
    ],
    inStock: true
  }
];

export const INITIAL_ORDERS: OrderItem[] = [
  {
    id: 'order-1',
    orderNumber: '#3BS12456',
    date: '18 May 2024',
    time: '10:30 AM',
    status: 'Pending',
    productName: '3BS Pro Backpack',
    productImage: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&auto=format&fit=crop&q=80',
    color: 'Black',
    quantity: 1,
    totalPrice: 1699,
    canCancel: true
  },
  {
    id: 'order-2',
    orderNumber: '#3BS12455',
    date: '16 May 2024',
    time: '04:20 PM',
    status: 'Confirmed',
    productName: '3BS Basic Backpack',
    productImage: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&auto=format&fit=crop&q=80',
    color: 'Navy Blue',
    quantity: 1,
    totalPrice: 999,
    canCancel: true
  },
  {
    id: 'order-3',
    orderNumber: '#3BS12454',
    date: '15 May 2024',
    time: '11:15 AM',
    status: 'Shipped',
    productName: '3BS Urban Lite Backpack',
    productImage: 'https://images.unsplash.com/photo-1577733966973-d680bffd2e80?w=400&auto=format&fit=crop&q=80',
    color: 'Grey',
    quantity: 1,
    totalPrice: 1299,
    estimatedDelivery: '20 May 2024',
    courier: 'Delhivery',
    canCancel: false
  },
  {
    id: 'order-4',
    orderNumber: '#3BS12453',
    date: '12 May 2024',
    time: '09:40 AM',
    status: 'Delivered',
    productName: '3BS Street Backpack',
    productImage: 'https://images.unsplash.com/photo-1509762774605-f07235a08f1f?w=400&auto=format&fit=crop&q=80',
    color: 'Green',
    quantity: 1,
    totalPrice: 1199,
    deliveredDate: '14 May 2024',
    canCancel: false
  },
  {
    id: 'order-5',
    orderNumber: '#3BS12452',
    date: '09 May 2024',
    time: '02:30 PM',
    status: 'Returned',
    productName: '3BS College Backpack',
    productImage: 'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=400&auto=format&fit=crop&q=80',
    color: 'Red',
    quantity: 1,
    totalPrice: 1099,
    returnDate: '13 May 2024',
    canCancel: false
  }
];

export const PURCHASE_BILLS: PurchaseBill[] = [
  {
    id: 'bill-1',
    billNumber: 'INV-2024-3BS-8901',
    date: '18 May 2024',
    items: [{ name: '3BS Pro Backpack (Black)', qty: 1, price: 1699 }],
    subtotal: 1699,
    tax: 0,
    discount: 0,
    total: 1699,
    paymentMethod: 'UPI (Google Pay)',
    status: 'Paid'
  },
  {
    id: 'bill-2',
    billNumber: 'INV-2024-3BS-8762',
    date: '16 May 2024',
    items: [{ name: '3BS Basic Backpack (Navy Blue)', qty: 1, price: 999 }],
    subtotal: 999,
    tax: 0,
    discount: 0,
    total: 999,
    paymentMethod: 'Credit Card (HDFC ****4129)',
    status: 'Paid'
  },
  {
    id: 'bill-3',
    billNumber: 'INV-2024-3BS-8510',
    date: '15 May 2024',
    items: [{ name: '3BS Urban Lite Backpack (Grey)', qty: 1, price: 1299 }],
    subtotal: 1299,
    tax: 0,
    discount: 0,
    total: 1299,
    paymentMethod: 'Net Banking',
    status: 'Paid'
  }
];

export const NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Order Confirmed! 📦',
    message: 'Your order #3BS12456 for 3BS Pro Backpack has been confirmed.',
    time: '10 mins ago',
    read: false,
    isRead: false,
    type: 'order'
  },
  {
    id: 'notif-2',
    title: 'Flash Sale Alert! ⚡',
    message: 'Get up to 50% off on all Duffel and Travel Bags this weekend!',
    time: '2 hours ago',
    read: false,
    isRead: false,
    type: 'promo'
  },
  {
    id: 'notif-3',
    title: 'Package Out for Delivery 🚚',
    message: 'Delhivery courier is out for delivery with order #3BS12454.',
    time: '1 day ago',
    read: true,
    isRead: true,
    type: 'delivery'
  }
];

export const MOCK_PRODUCTS = PRODUCTS;
export const MOCK_CATEGORIES = CATEGORIES;
export const MOCK_ORDERS = INITIAL_ORDERS;
export const MOCK_USER = INITIAL_USER;
export const MOCK_NOTIFICATIONS = NOTIFICATIONS;

