import React, { useState } from 'react';
import {
  ArrowLeft,
  Search,
  ShoppingBag,
  Package,
  Eye,
  XCircle,
  Truck,
  RotateCcw,
  ChevronRight,
  CheckCircle2,
  Clock,
  MapPin,
  Download,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { OrderItem, OrderStatus, Product } from '../../types';

interface OrdersScreenProps {
  orders: OrderItem[];
  cartCount: number;
  initialFilter?: string;
  onBack: () => void;
  onOpenCart: () => void;
  onCancelOrder: (orderId: string) => void;
  onBuyAgain: (productName: string) => void;
  onOpenProductByName: (productName: string) => void;
}

export const OrdersScreen: React.FC<OrdersScreenProps> = ({
  orders,
  cartCount,
  initialFilter = 'All Orders',
  onBack,
  onOpenCart,
  onCancelOrder,
  onBuyAgain,
  onOpenProductByName,
}) => {
  const [activeTab, setActiveTab] = useState<string>(initialFilter);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedOrderForDetails, setSelectedOrderForDetails] = useState<OrderItem | null>(null);
  const [selectedOrderForTracking, setSelectedOrderForTracking] = useState<OrderItem | null>(null);
  const [cancellingOrderId, setCancellingOrderId] = useState<string | null>(null);

  const tabs = ['All Orders', 'Pending', 'Confirmed', 'Shipped', 'Delivered', 'Returns'];

  const filteredOrders = orders.filter((order) => {
    // Tab filter
    if (activeTab === 'All Orders') {
      // pass
    } else if (activeTab === 'Returns') {
      if (order.status !== 'Returned') return false;
    } else if (order.status !== activeTab) {
      return false;
    }

    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        order.orderNumber.toLowerCase().includes(q) ||
        order.productName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'Pending':
        return {
          textColor: 'text-amber-600',
          dotColor: 'bg-amber-500',
          label: '• Pending',
        };
      case 'Confirmed':
        return {
          textColor: 'text-green-600',
          dotColor: 'bg-green-500',
          label: '• Confirmed',
        };
      case 'Shipped':
        return {
          textColor: 'text-blue-600',
          dotColor: 'bg-blue-500',
          label: '• Shipped',
        };
      case 'Delivered':
        return {
          textColor: 'text-emerald-600',
          dotColor: 'bg-emerald-500',
          label: '• Delivered',
        };
      case 'Returned':
        return {
          textColor: 'text-orange-600',
          dotColor: 'bg-orange-500',
          label: '• Returned',
        };
    }
  };

  return (
    <div className="pb-28 pt-2 text-stone-900 bg-[#FAFAFA] min-h-screen">
      {/* Header */}
      <header className="px-5 py-2.5 flex items-center justify-between sticky top-0 bg-[#FAFAFA]/95 backdrop-blur-md z-30">
        <button
          id="orders-back-button"
          onClick={onBack}
          className="p-1.5 -ml-1.5 text-stone-900 hover:text-amber-500 transition-colors"
          aria-label="Back"
        >
          <ArrowLeft className="w-6 h-6 stroke-[2.2]" />
        </button>

        <h1 className="text-lg font-bold text-stone-900 tracking-tight">
          My Orders
        </h1>

        <div className="flex items-center gap-3">
          <button
            id="orders-search-toggle"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="p-1.5 text-stone-900 hover:text-amber-500 transition-colors"
            aria-label="Search"
          >
            <Search className="w-5 h-5 stroke-[2.2]" />
          </button>

          <button
            id="orders-cart-button"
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

      {/* Search Input Box */}
      {isSearchOpen && (
        <div className="px-5 py-2">
          <input
            id="orders-search-input"
            type="text"
            placeholder="Search by order ID or bag name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
            className="w-full bg-white text-stone-900 placeholder:text-stone-400 rounded-xl px-4 py-2.5 text-sm border border-stone-300 shadow-xs focus:border-amber-400 outline-none"
          />
        </div>
      )}

      {/* Filter Tabs */}
      <div className="px-5 mt-2">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                id={`orders-tab-${tab.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-stone-950 text-white shadow-xs'
                    : 'bg-white text-stone-700 border border-stone-200/80 hover:bg-stone-50'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Track Status Banner */}
      <div className="px-5 mt-4">
        <div
          id="orders-track-status-banner"
          onClick={() => {
            const shippedOrActive = orders.find(
              (o) => o.status === 'Shipped' || o.status === 'Confirmed' || o.status === 'Pending'
            );
            if (shippedOrActive) {
              setSelectedOrderForTracking(shippedOrActive);
            }
          }}
          className="bg-[#FFFBEB] border border-amber-200/90 rounded-2xl p-4 flex items-center justify-between shadow-2xs cursor-pointer hover:bg-amber-100/60 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/30 flex items-center justify-center text-amber-600">
              <Package className="w-5 h-5 stroke-[2]" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-stone-900 leading-tight">
                Track your order status
              </h4>
              <p className="text-[11px] text-stone-600 mt-0.5">
                Stay updated with your recent orders
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-stone-400 stroke-[2]" />
        </div>
      </div>

      {/* Orders List */}
      <div className="px-5 mt-4 flex flex-col gap-3.5">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200 mt-2 p-6">
            <Package className="w-10 h-10 text-stone-300 mx-auto mb-2" />
            <h4 className="text-sm font-bold text-stone-800">No orders found</h4>
            <p className="text-xs text-stone-500 mt-1">There are no orders in this status category.</p>
          </div>
        ) : (
          filteredOrders.map((order) => {
            const statusInfo = getStatusBadge(order.status);

            return (
              <div
                key={order.id}
                id={`order-card-${order.orderNumber.replace('#', '')}`}
                className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs flex flex-col gap-3"
              >
                {/* Order Card Header */}
                <div className="flex items-center justify-between border-b border-stone-100 pb-2.5">
                  <div>
                    <span className="text-xs font-bold text-stone-900">
                      Order ID: {order.orderNumber}
                    </span>
                    <p className="text-[10.5px] text-stone-500 mt-0.5">
                      {order.date} | {order.time}
                    </p>
                  </div>

                  <button
                    id={`order-status-btn-${order.id}`}
                    onClick={() => setSelectedOrderForTracking(order)}
                    className={`flex items-center gap-1 text-xs font-bold ${statusInfo.textColor} hover:opacity-80`}
                  >
                    <span>{statusInfo.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                </div>

                {/* Product Detail in Order - Touch bag to view detail */}
                <div
                  id={`order-product-row-${order.id}`}
                  onClick={() => onOpenProductByName(order.productName)}
                  className="flex items-center gap-3.5 cursor-pointer group p-1 -m-1 rounded-xl hover:bg-stone-50 transition-colors"
                  title="Touch to view product details"
                >
                  <div className="w-16 h-16 rounded-xl bg-stone-50 border border-stone-100 p-1.5 flex items-center justify-center shrink-0 group-hover:border-amber-300 transition-colors">
                    <img
                      src={order.productImage}
                      alt={order.productName}
                      className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-stone-900 truncate group-hover:text-amber-600 transition-colors flex items-center gap-1">
                      <span>{order.productName}</span>
                    </h4>
                    <p className="text-[11px] text-stone-500 mt-0.5">
                      Color: {order.color}
                    </p>
                    <p className="text-[11px] text-stone-500">
                      Qty: {order.quantity}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-stone-500 block">Total</span>
                    <span className="text-sm font-extrabold text-stone-950">
                      ₹{order.totalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {/* Delivery details if shipped/delivered/returned */}
                {order.status === 'Shipped' && order.estimatedDelivery && (
                  <div className="bg-blue-50/60 rounded-xl p-2 px-3 text-[11px] text-stone-700 flex items-center justify-between border border-blue-100">
                    <span className="text-stone-500 font-medium">Estimated Delivery</span>
                    <span className="font-bold text-blue-900">
                      {order.estimatedDelivery} {order.courier ? `via ${order.courier}` : ''}
                    </span>
                  </div>
                )}

                {order.status === 'Delivered' && order.deliveredDate && (
                  <div className="bg-emerald-50/60 rounded-xl p-2 px-3 text-[11px] text-stone-700 flex items-center justify-between border border-emerald-100">
                    <span className="text-stone-500 font-medium">Delivered On</span>
                    <span className="font-bold text-emerald-900">{order.deliveredDate}</span>
                  </div>
                )}

                {order.status === 'Returned' && order.returnDate && (
                  <div className="bg-orange-50/60 rounded-xl p-2 px-3 text-[11px] text-stone-700 flex items-center justify-between border border-orange-100">
                    <span className="text-stone-500 font-medium">Return Completed</span>
                    <span className="font-bold text-orange-900">{order.returnDate}</span>
                  </div>
                )}

                {/* Order Action Buttons */}
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  {/* Left Button */}
                  {order.canCancel ? (
                    <button
                      id={`cancel-order-${order.id}`}
                      onClick={() => setCancellingOrderId(order.id)}
                      className="w-full bg-white hover:bg-stone-50 text-stone-700 border border-stone-200 rounded-xl py-2 px-3 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <XCircle className="w-3.5 h-3.5 text-stone-400 stroke-[2]" />
                      <span>Cancel Order</span>
                    </button>
                  ) : order.status === 'Shipped' ? (
                    <button
                      id={`track-order-${order.id}`}
                      onClick={() => setSelectedOrderForTracking(order)}
                      className="w-full bg-white hover:bg-stone-50 text-stone-700 border border-stone-200 rounded-xl py-2 px-3 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Truck className="w-3.5 h-3.5 text-blue-600 stroke-[2]" />
                      <span>Track Order</span>
                    </button>
                  ) : order.status === 'Delivered' ? (
                    <button
                      id={`buy-again-${order.id}`}
                      onClick={() => onBuyAgain(order.productName)}
                      className="w-full bg-white hover:bg-stone-50 text-stone-700 border border-stone-200 rounded-xl py-2 px-3 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-stone-500 stroke-[2]" />
                      <span>Buy Again</span>
                    </button>
                  ) : (
                    <button
                      id={`return-details-${order.id}`}
                      onClick={() => setSelectedOrderForDetails(order)}
                      className="w-full bg-white hover:bg-stone-50 text-stone-700 border border-stone-200 rounded-xl py-2 px-3 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-stone-500 stroke-[2]" />
                      <span>View Return Details</span>
                    </button>
                  )}

                  {/* Right Button (View Details) */}
                  <button
                    id={`view-details-${order.id}`}
                    onClick={() => setSelectedOrderForDetails(order)}
                    className="w-full bg-white hover:bg-amber-50 text-amber-600 border border-amber-400 rounded-xl py-2 px-3 text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5 text-amber-500 stroke-[2.2]" />
                    <span>View Details</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Cancel Order Confirmation Modal */}
      {cancellingOrderId && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xs w-full p-5 shadow-xl border border-stone-200 text-center animate-scale-up">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-3">
              <AlertCircle className="w-6 h-6 stroke-[2]" />
            </div>
            <h3 className="text-base font-bold text-stone-900">Cancel Order?</h3>
            <p className="text-xs text-stone-600 mt-1">
              Are you sure you want to cancel this order? This action cannot be undone.
            </p>
            <div className="grid grid-cols-2 gap-2 mt-4">
              <button
                onClick={() => setCancellingOrderId(null)}
                className="bg-stone-100 text-stone-800 text-xs font-bold py-2.5 rounded-xl hover:bg-stone-200"
              >
                No, Keep
              </button>
              <button
                onClick={() => {
                  onCancelOrder(cancellingOrderId);
                  setCancellingOrderId(null);
                }}
                className="bg-red-600 text-white text-xs font-bold py-2.5 rounded-xl hover:bg-red-700"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Live Order Tracking Modal */}
      {selectedOrderForTracking && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-3xl sm:rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-4">
              <div>
                <h3 className="text-base font-extrabold text-stone-900">Track Order</h3>
                <p className="text-xs text-stone-500">{selectedOrderForTracking.orderNumber}</p>
              </div>
              <button
                onClick={() => setSelectedOrderForTracking(null)}
                className="p-1 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Stepper */}
            <div className="py-2 space-y-6 relative pl-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-stone-200">
              <div className="relative flex items-start gap-3">
                <div className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-green-500 text-white flex items-center justify-center text-[10px] font-bold">
                  ✓
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-900">Order Placed & Confirmed</h4>
                  <p className="text-[11px] text-stone-500">{selectedOrderForTracking.date} • {selectedOrderForTracking.time}</p>
                </div>
              </div>

              <div className="relative flex items-start gap-3">
                <div
                  className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    selectedOrderForTracking.status !== 'Pending'
                      ? 'bg-green-500 text-white'
                      : 'bg-stone-300 text-stone-600'
                  }`}
                >
                  {selectedOrderForTracking.status !== 'Pending' ? '✓' : '2'}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-900">Packed at Warehouse</h4>
                  <p className="text-[11px] text-stone-500">3BS Central Fulfillment Hub, Bengaluru</p>
                </div>
              </div>

              <div className="relative flex items-start gap-3">
                <div
                  className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    selectedOrderForTracking.status === 'Shipped' || selectedOrderForTracking.status === 'Delivered'
                      ? 'bg-green-500 text-white'
                      : 'bg-stone-300 text-stone-600'
                  }`}
                >
                  {selectedOrderForTracking.status === 'Shipped' || selectedOrderForTracking.status === 'Delivered' ? '✓' : '3'}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-900">Out for Delivery</h4>
                  <p className="text-[11px] text-stone-500">
                    {selectedOrderForTracking.courier || 'Express Courier'} • Awaiting doorstep arrival
                  </p>
                </div>
              </div>

              <div className="relative flex items-start gap-3">
                <div
                  className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    selectedOrderForTracking.status === 'Delivered'
                      ? 'bg-green-500 text-white'
                      : 'bg-stone-300 text-stone-600'
                  }`}
                >
                  {selectedOrderForTracking.status === 'Delivered' ? '✓' : '4'}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-900">Delivered</h4>
                  <p className="text-[11px] text-stone-500">
                    {selectedOrderForTracking.deliveredDate || 'Estimated arrival shortly'}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-100 flex justify-end">
              <button
                onClick={() => setSelectedOrderForTracking(null)}
                className="bg-amber-400 text-stone-950 font-bold text-xs px-5 py-2.5 rounded-xl hover:bg-amber-500"
              >
                Close Tracking
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Order Details Modal with Bill/Invoice */}
      {selectedOrderForDetails && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-3xl sm:rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-4">
              <div>
                <h3 className="text-base font-extrabold text-stone-900">Order Details & Invoice</h3>
                <p className="text-xs text-stone-500">{selectedOrderForDetails.orderNumber}</p>
              </div>
              <button
                onClick={() => setSelectedOrderForDetails(null)}
                className="p-1 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive Bag Item Card - Touch to go to Product Details */}
            <div
              id="order-detail-touch-bag"
              onClick={() => {
                const prodName = selectedOrderForDetails.productName;
                setSelectedOrderForDetails(null);
                onOpenProductByName(prodName);
              }}
              className="bg-stone-50 hover:bg-amber-50/70 active:scale-[0.99] transition-all rounded-xl p-3.5 flex items-center gap-3.5 border border-stone-200 hover:border-amber-300 cursor-pointer group shadow-2xs"
            >
              <div className="relative w-16 h-16 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0 border border-stone-100 group-hover:shadow-xs transition-shadow">
                <img
                  src={selectedOrderForDetails.productImage}
                  alt={selectedOrderForDetails.productName}
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-extrabold text-stone-900 group-hover:text-amber-600 transition-colors truncate">
                    {selectedOrderForDetails.productName}
                  </h4>
                  <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  Color: {selectedOrderForDetails.color} • Qty: {selectedOrderForDetails.quantity}
                </p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-xs font-black text-stone-950">
                    ₹{selectedOrderForDetails.totalPrice.toLocaleString('en-IN')}
                  </p>
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md flex items-center gap-1 group-hover:bg-amber-200 transition-colors">
                    <span>View Product</span>
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>

            {/* Price breakdown */}
            <div className="mt-4 space-y-2 text-xs border-b border-stone-100 pb-3">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span>₹{selectedOrderForDetails.totalPrice.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Delivery Charge</span>
                <span className="text-green-600 font-bold">FREE</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Taxes & GST (Included)</span>
                <span>₹0.00</span>
              </div>
              <div className="flex justify-between font-extrabold text-stone-900 text-sm pt-1 border-t border-stone-100">
                <span>Grand Total</span>
                <span>₹{selectedOrderForDetails.totalPrice.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="mt-3 text-xs text-stone-600">
              <span className="font-bold text-stone-800 block mb-1">Delivery Address:</span>
              <p>Ashif K</p>
              <p>Flat 402, Royal Palms, MG Road, Bengaluru, Karnataka - 560001</p>
              <p className="mt-1">Phone: +91 81234 56789</p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  window.print();
                }}
                className="bg-stone-100 text-stone-800 text-xs font-bold py-2.5 rounded-xl hover:bg-stone-200 flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save Invoice</span>
              </button>
              <button
                onClick={() => setSelectedOrderForDetails(null)}
                className="bg-amber-400 text-stone-950 text-xs font-bold py-2.5 rounded-xl hover:bg-amber-500"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
