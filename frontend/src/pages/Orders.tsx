import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { History, Calendar, MapPin, DollarSign, Package, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import api from '../services/api';
import { Order } from '../types';

export const Orders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState<number | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get<Order[]>('/orders');
        setOrders(response.data);
      } catch (err) {
        console.error('Failed to load orders', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const toggleExpand = (orderId: number) => {
    setExpandedOrder((prev) => (prev === orderId ? null : orderId));
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'PENDING':
        return 'bg-amber-500/10 border-amber-500/20 text-amber-600 dark:text-amber-400';
      case 'PROCESSING':
        return 'bg-blue-500/10 border-blue-500/20 text-blue-600 dark:text-blue-400';
      case 'SHIPPED':
        return 'bg-purple-500/10 border-purple-500/20 text-purple-600 dark:text-purple-400';
      case 'DELIVERED':
        return 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400';
      case 'CANCELLED':
        return 'bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400';
      default:
        return 'bg-slate-500/10 border-slate-500/20 text-slate-600 dark:text-slate-400';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0a0d16]">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-indigo-500 border-t-transparent"></div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-md mx-auto py-16 px-4 text-center space-y-6">
        <div className="mx-auto h-20 w-20 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-400">
          <History size={40} className="stroke-1" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">No Orders Found</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
            You haven't placed any orders yet. Visit our shop to get started!
          </p>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-all shadow-md"
        >
          Explore Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Order History</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Review, track, and details of your previous orders.</p>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {orders.map((order) => {
          const isExpanded = expandedOrder === order.id;
          const formattedDate = new Date(order.orderDate).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          });

          return (
            <div
              key={order.id}
              className="glass-card rounded-2xl border border-slate-200/50 dark:border-white/5 bg-white dark:bg-[#101524]/20 overflow-hidden transition-all duration-300"
            >
              {/* Card Header Info */}
              <div
                onClick={() => toggleExpand(order.id)}
                className="p-5 flex flex-col sm:flex-row gap-4 sm:items-center justify-between cursor-pointer hover:bg-slate-50/50 dark:hover:bg-white/2 transition-colors select-none"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-slate-950 dark:text-white">Order #{order.id}</span>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-450">
                    <Calendar size={13} />
                    <span>{formattedDate}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6">
                  <div className="text-left sm:text-right">
                    <span className="text-xs text-slate-500 dark:text-slate-400">Total Price</span>
                    <p className="font-extrabold text-indigo-600 dark:text-indigo-400 text-lg">${order.totalPrice.toFixed(2)}</p>
                  </div>
                  <div className="text-slate-400 hover:text-slate-600 p-1">
                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </div>
              </div>

              {/* Card Body - Expanded Items */}
              {isExpanded && (
                <div className="px-5 pb-5 border-t border-slate-200/50 dark:border-white/5 bg-slate-50/30 dark:bg-black/5 animate-slide-in space-y-4 pt-4">
                  {/* Shipping details */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                      <MapPin size={12} className="text-indigo-500" />
                      Shipping Coordinates
                    </span>
                    <p className="text-xs font-medium text-slate-650 dark:text-slate-300 pl-4">{order.shippingAddress}</p>
                  </div>

                  {/* Purchased items list */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                      <Package size={12} className="text-indigo-500" />
                      Items Ordered ({order.orderItems.reduce((acc, item) => acc + item.quantity, 0)})
                    </span>
                    
                    <div className="divide-y divide-slate-200/50 dark:divide-white/5 pl-4">
                      {order.orderItems.map((item) => (
                        <div key={item.id} className="py-2.5 flex items-center justify-between text-xs first:pt-0 last:pb-0">
                          <div className="flex items-center gap-3">
                            <img
                              src={item.productImage}
                              alt={item.productTitle}
                              className="h-8 w-8 object-contain bg-white border border-slate-200 dark:border-white/5 p-0.5 rounded-lg shrink-0"
                            />
                            <div>
                              <Link
                                to={`/products/${item.productId}`}
                                className="font-bold text-slate-800 dark:text-slate-200 hover:text-indigo-500 hover:underline flex items-center gap-1"
                              >
                                <span>{item.productTitle}</span>
                                <ExternalLink size={10} className="text-slate-400" />
                              </Link>
                              <span className="text-slate-400">Quantity: {item.quantity}</span>
                            </div>
                          </div>
                          <span className="font-bold text-slate-900 dark:text-white">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
