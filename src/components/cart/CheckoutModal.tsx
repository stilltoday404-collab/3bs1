import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  ShieldCheck,
  CreditCard,
  Smartphone,
  Banknote,
  Building2,
  MapPin,
  ChevronRight,
  Check,
  Home,
  Store,
  Plus,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem, Product, ProductColor, UserProfile, AddressItem } from '../../types';

interface CheckoutModalProps {
  isOpen: boolean;
  cartItems: CartItem[];
  directBuyItem?: { product: Product; color: ProductColor; quantity: number } | null;
  user: UserProfile;
  onClose: () => void;
  onOrderSuccess: (newOrder: any) => void;
  onOpenDeliveryAddress?: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  cartItems,
  directBuyItem,
  user,
  onClose,
  onOrderSuccess,
  onOpenDeliveryAddress,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'cod'>('upi');
  const [upiApp, setUpiApp] = useState('gpay');
  const [isPlacing, setIsPlacing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [createdOrderNumber, setCreatedOrderNumber] = useState('');
  const [isSelectingAddress, setIsSelectingAddress] = useState(false);

  // Default addresses list from user or fallback
  const addresses: AddressItem[] = (user.addresses && user.addresses.length > 0)
    ? user.addresses
    : [
        {
          id: 'addr-1',
          name: user.name || 'Ashif K',
          phone: user.phone || '8123456789',
          alternatePhone: '9876543210',
          houseOrShopNumber: 'Flat 402, Royal Palms',
          areaLocality: 'MG Road, Near Metro Station',
          city: 'Bengaluru',
          state: 'Karnataka',
          pincode: '560001',
          type: 'House',
          isDefault: true,
        },
        {
          id: 'addr-2',
          name: 'Ashif K (Store)',
          phone: user.phone || '8123456789',
          alternatePhone: '',
          houseOrShopNumber: 'Shop #12, 3BS Bags Retail Hub',
          areaLocality: 'Indiranagar 100ft Road',
          city: 'Bengaluru',
          state: 'Karnataka',
          pincode: '560038',
          type: 'Shop',
          isDefault: false,
        },
      ];

  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];
  const [selectedAddressId, setSelectedAddressId] = useState<string>(defaultAddr?.id || 'addr-1');

  if (!isOpen) return null;

  const currentSelectedAddress =
    addresses.find((a) => a.id === selectedAddressId) || defaultAddr || addresses[0];

  const itemsToCheckout = directBuyItem
    ? [{ product: directBuyItem.product, color: directBuyItem.color, quantity: directBuyItem.quantity }]
    : cartItems;

  const subtotal = itemsToCheckout.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const total = subtotal;

  const handlePlaceOrder = () => {
    setIsPlacing(true);
    setTimeout(() => {
      const orderNum = `#3BS${Math.floor(10000 + Math.random() * 90000)}`;
      setCreatedOrderNumber(orderNum);
      setIsPlacing(false);
      setIsSuccess(true);

      // Fire confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (e) {}

      const now = new Date();
      const dateStr = now.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      const timeStr = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });

      const newOrder = {
        id: `order-${Date.now()}`,
        orderNumber: orderNum,
        date: dateStr,
        time: timeStr,
        status: 'Pending' as const,
        productName: itemsToCheckout[0]?.product.name || '3BS Backpack',
        productImage:
          itemsToCheckout[0]?.product.images[0] ||
          'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=60',
        color: itemsToCheckout[0]?.color.name || 'Black',
        quantity: itemsToCheckout[0]?.quantity || 1,
        totalPrice: total,
        canCancel: true,
        deliveryAddress: `${currentSelectedAddress.houseOrShopNumber}, ${currentSelectedAddress.areaLocality}, ${currentSelectedAddress.city} - ${currentSelectedAddress.pincode}`,
      };

      onOrderSuccess(newOrder);
    }, 1200);
  };

  return (
    <div
      id="checkout-modal-overlay"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
      onClick={(e) => {
        // Close modal and return to same page when clicking backdrop
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-white rounded-t-3xl sm:rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200 max-h-[90vh] overflow-y-auto animate-slide-up relative">
        {!isSuccess ? (
          <>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-4">
              <div>
                <h2 className="text-base font-extrabold text-stone-900">Payment & Checkout</h2>
                <p className="text-xs text-stone-500">
                  {directBuyItem ? 'Instant Buy Checkout' : 'Complete your bag order'}
                </p>
              </div>
              <button
                id="checkout-close-btn"
                onClick={onClose}
                className="p-1.5 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200 transition-colors cursor-pointer"
                aria-label="Close checkout and go back"
              >
                <X className="w-5 h-5 stroke-[2]" />
              </button>
            </div>

            {/* Select Delivery Address Section */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-stone-900 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" />
                  <span>Select Delivery Address</span>
                </span>
                <button
                  id="checkout-change-address-btn"
                  onClick={() => setIsSelectingAddress(!isSelectingAddress)}
                  className="text-[11px] font-bold text-amber-600 hover:text-amber-700 underline cursor-pointer"
                >
                  {isSelectingAddress ? 'Done' : 'Change Address'}
                </button>
              </div>

              {/* Address selector drawer / list */}
              {isSelectingAddress ? (
                <div className="space-y-2 mb-3 bg-amber-50/30 p-3 rounded-2xl border border-amber-200 animate-fade-in">
                  <p className="text-[11px] font-bold text-stone-700 mb-1">
                    Choose from saved addresses:
                  </p>
                  {addresses.map((addr) => {
                    const isSelected = addr.id === currentSelectedAddress.id;
                    const isShop = addr.type === 'Shop';
                    return (
                      <div
                        key={addr.id}
                        id={`checkout-select-addr-${addr.id}`}
                        onClick={() => {
                          setSelectedAddressId(addr.id);
                          setIsSelectingAddress(false);
                        }}
                        className={`p-3 rounded-xl border cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-white border-amber-500 shadow-xs ring-1 ring-amber-400'
                            : 'bg-stone-50 border-stone-200 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                                isShop
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}
                            >
                              {isShop ? <Store className="w-3 h-3" /> : <Home className="w-3 h-3" />}
                              <span>{addr.type}</span>
                            </span>
                            <span className="text-xs font-bold text-stone-900">{addr.name}</span>
                          </div>
                          {isSelected && (
                            <div className="w-4 h-4 rounded-full bg-amber-500 text-white flex items-center justify-center">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </div>
                          )}
                        </div>
                        <p className="text-[11px] text-stone-600 mt-1 truncate">
                          {addr.houseOrShopNumber}, {addr.areaLocality}
                        </p>
                        <p className="text-[10px] text-stone-500">
                          {addr.city} - {addr.pincode} • +91 {addr.phone}
                        </p>
                      </div>
                    );
                  })}

                  {onOpenDeliveryAddress && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenDeliveryAddress();
                      }}
                      className="w-full mt-2 py-2 px-3 bg-white hover:bg-stone-100 border border-stone-300 rounded-xl text-xs font-bold text-stone-800 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Manage / Add New Address</span>
                    </button>
                  )}
                </div>
              ) : (
                /* Selected Address Active Card */
                <div
                  onClick={() => setIsSelectingAddress(true)}
                  className="bg-stone-50 hover:bg-stone-100/80 border border-stone-200/80 rounded-2xl p-3.5 text-xs text-stone-700 cursor-pointer transition-all group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 text-[10.5px] font-extrabold px-2 py-0.5 rounded-md ${
                          currentSelectedAddress.type === 'Shop'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {currentSelectedAddress.type === 'Shop' ? (
                          <Store className="w-3 h-3" />
                        ) : (
                          <Home className="w-3 h-3" />
                        )}
                        <span>{currentSelectedAddress.type}</span>
                      </span>
                      <p className="font-extrabold text-stone-950 text-xs">
                        {currentSelectedAddress.name}
                      </p>
                    </div>

                    <span className="text-[10.5px] text-amber-600 font-bold group-hover:underline flex items-center gap-0.5">
                      Change
                      <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>

                  <p className="text-stone-700 font-medium mt-1">
                    {currentSelectedAddress.houseOrShopNumber}, {currentSelectedAddress.areaLocality}
                  </p>
                  <p className="text-stone-500 text-[11px] mt-0.5">
                    {currentSelectedAddress.city}, {currentSelectedAddress.state} -{' '}
                    <span className="font-bold text-stone-800">{currentSelectedAddress.pincode}</span>
                  </p>
                  <p className="text-stone-600 font-bold text-[11px] mt-1 flex items-center gap-2">
                    <span>📞 +91 {currentSelectedAddress.phone}</span>
                    {currentSelectedAddress.alternatePhone && (
                      <span className="text-stone-400 font-normal">
                        (Alt: +91 {currentSelectedAddress.alternatePhone})
                      </span>
                    )}
                  </p>
                </div>
              )}
            </div>

            {/* Order Items Preview */}
            <div className="mb-4">
              <span className="text-xs font-bold text-stone-900 block mb-2">Items Summary</span>
              <div className="space-y-2 max-h-32 overflow-y-auto pr-1">
                {itemsToCheckout.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between bg-stone-50 p-2 rounded-xl border border-stone-200/60"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={item.product.images[0]}
                        alt=""
                        className="w-10 h-10 object-contain mix-blend-multiply bg-white rounded-lg p-0.5"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-stone-900 truncate">
                          {item.product.name}
                        </p>
                        <p className="text-[10px] text-stone-500">
                          Qty: {item.quantity} • {item.color.name}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-stone-900 whitespace-nowrap">
                      ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="mb-4">
              <span className="text-xs font-bold text-stone-900 block mb-2">Select Payment Method</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  id="pay-method-upi"
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    paymentMethod === 'upi'
                      ? 'border-amber-400 bg-amber-50/50 shadow-xs'
                      : 'border-stone-200 bg-white hover:bg-stone-50'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1">
                    <Smartphone className="w-4 h-4 text-stone-800" />
                    {paymentMethod === 'upi' && (
                      <div className="w-3.5 h-3.5 rounded-full bg-amber-500 text-white flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-900">UPI Instant</p>
                    <p className="text-[10px] text-stone-500">GPay, PhonePe, Paytm</p>
                  </div>
                </button>

                <button
                  id="pay-method-card"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'border-amber-400 bg-amber-50/50 shadow-xs'
                      : 'border-stone-200 bg-white hover:bg-stone-50'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1">
                    <CreditCard className="w-4 h-4 text-stone-800" />
                    {paymentMethod === 'card' && (
                      <div className="w-3.5 h-3.5 rounded-full bg-amber-500 text-white flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-900">Cards</p>
                    <p className="text-[10px] text-stone-500">Credit / Debit card</p>
                  </div>
                </button>

                <button
                  id="pay-method-netbanking"
                  onClick={() => setPaymentMethod('netbanking')}
                  className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    paymentMethod === 'netbanking'
                      ? 'border-amber-400 bg-amber-50/50 shadow-xs'
                      : 'border-stone-200 bg-white hover:bg-stone-50'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1">
                    <Building2 className="w-4 h-4 text-stone-800" />
                    {paymentMethod === 'netbanking' && (
                      <div className="w-3.5 h-3.5 rounded-full bg-amber-500 text-white flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-900">Net Banking</p>
                    <p className="text-[10px] text-stone-500">All Indian banks</p>
                  </div>
                </button>

                <button
                  id="pay-method-cod"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    paymentMethod === 'cod'
                      ? 'border-amber-400 bg-amber-50/50 shadow-xs'
                      : 'border-stone-200 bg-white hover:bg-stone-50'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1">
                    <Banknote className="w-4 h-4 text-stone-800" />
                    {paymentMethod === 'cod' && (
                      <div className="w-3.5 h-3.5 rounded-full bg-amber-500 text-white flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-900">Cash on Delivery</p>
                    <p className="text-[10px] text-stone-500">Pay at doorstep</p>
                  </div>
                </button>
              </div>

              {/* UPI Sub Options */}
              {paymentMethod === 'upi' && (
                <div className="mt-3 p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-2 animate-fade-in">
                  <p className="text-[11px] font-bold text-stone-700">Choose UPI App:</p>
                  <div className="flex gap-2">
                    {['gpay', 'phonepe', 'paytm'].map((app) => (
                      <button
                        key={app}
                        onClick={() => setUpiApp(app)}
                        className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold capitalize border transition-all cursor-pointer ${
                          upiApp === app
                            ? 'bg-stone-900 text-white border-stone-900'
                            : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
                        }`}
                      >
                        {app}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Price Details */}
            <div className="bg-[#FAFAFA] border border-stone-200/80 rounded-2xl p-3.5 space-y-1.5 text-xs text-stone-600 mb-4">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping & Handling</span>
                <span className="text-green-600 font-bold">FREE</span>
              </div>
              <div className="flex justify-between">
                <span>GST (18% Included)</span>
                <span>₹0</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-stone-950 pt-2 border-t border-stone-200">
                <span>Total Payable</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Security Note */}
            <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500 mb-4">
              <ShieldCheck className="w-4 h-4 text-green-600" />
              <span>256-Bit SSL Encrypted & 100% Safe Payments</span>
            </div>

            {/* Action Button */}
            <button
              id="confirm-pay-button"
              onClick={handlePlaceOrder}
              disabled={isPlacing}
              className="w-full bg-amber-400 hover:bg-amber-500 disabled:opacity-50 text-stone-950 font-black text-xs py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xs transition-all tracking-wider uppercase cursor-pointer"
            >
              {isPlacing ? (
                <span>Processing Order...</span>
              ) : (
                <span>PAY & PLACE ORDER (₹{total.toLocaleString('en-IN')})</span>
              )}
            </button>
          </>
        ) : (
          /* Order Placed Success View */
          <div className="text-center py-4 animate-scale-up relative">
            <button
              id="checkout-success-close-btn"
              onClick={onClose}
              className="absolute top-0 right-0 p-1.5 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200 transition-colors cursor-pointer"
              aria-label="Close and return to page"
            >
              <X className="w-5 h-5 stroke-[2]" />
            </button>

            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 mt-2">
              <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
            </div>

            <h2 className="text-xl font-extrabold text-stone-900">Order Placed Successfully!</h2>
            <p className="text-xs text-stone-500 mt-1">
              Order ID: <span className="font-bold text-stone-900">{createdOrderNumber}</span>
            </p>

            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 my-5 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-stone-500">Delivering to:</span>
                <span className="font-bold text-stone-900 truncate max-w-[180px]">
                  {currentSelectedAddress.name} ({currentSelectedAddress.type})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Amount Paid:</span>
                <span className="font-bold text-stone-900">₹{total.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Payment Method:</span>
                <span className="font-bold text-stone-900 uppercase">{paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Est. Delivery:</span>
                <span className="font-bold text-emerald-600">Within 3-4 Days</span>
              </div>
            </div>

            <button
              id="success-view-orders-btn"
              onClick={onClose}
              className="w-full bg-stone-950 hover:bg-stone-800 text-white font-bold text-xs py-3.5 rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              View My Orders
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
