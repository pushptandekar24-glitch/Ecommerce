import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreditCard, CheckCircle, ArrowRight, Truck, MapPin, Phone, User, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import api from '../services/api';

export const Checkout: React.FC = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Form states
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Success states
  const [placedOrder, setPlacedOrder] = useState<any>(null);

  // Totals
  const shippingFee = cartTotal >= 150 ? 0.0 : 9.99;
  const estimatedTax = cartTotal * 0.08;
  const orderTotal = cartTotal + shippingFee + estimatedTax;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !address || !city || !zipCode || !phone) {
      showToast('Please fill out all shipping details', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const fullShippingString = `${fullName}, ${address}, ${city}, ZIP: ${zipCode}, Phone: ${phone}`;
      
      const response = await api.post('/orders', {
        shippingAddress: fullShippingString,
      });

      // Clear the local cart state since backend cart was deleted
      await clearCart();
      setPlacedOrder(response.data);
      showToast('Order placed successfully!', 'success');
    } catch (err: any) {
      const message = err.response?.data || 'Failed to place order';
      showToast(message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  // If order was successfully placed, render Success screen
  if (placedOrder) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-6 animate-slide-in">
        <div className="mx-auto h-20 w-20 rounded-full bg-emerald-100 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-500">
          <CheckCircle size={44} className="stroke-2" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Order Confirmed!</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Thank you for shopping with us. Your purchase has been logged under order reference:
          </p>
          <span className="inline-block bg-slate-100 dark:bg-white/5 px-3 py-1 rounded-lg text-sm font-bold text-slate-800 dark:text-slate-200 mt-2">
            Order ID: #{placedOrder.id}
          </span>
        </div>
        <div className="pt-6 border-t border-slate-200/50 dark:border-white/5 grid grid-cols-2 gap-4">
          <Link
            to="/orders"
            className="flex items-center justify-center gap-2 px-4 py-3 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all text-sm"
          >
            Order History
          </Link>
          <Link
            to="/shop"
            className="flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-md transition-all text-sm"
          >
            <span>Back to Shop</span>
          </Link>
        </div>
      </div>
    );
  }

  // Prevent accessing checkout with empty cart
  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto py-16 px-4 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white font-sans">No Items to Checkout</h2>
        <p className="text-slate-550 dark:text-slate-400 text-sm">Add products to your cart before proceeding.</p>
        <Link to="/shop" className="text-indigo-500 font-semibold text-sm hover:underline cursor-pointer">
          Shop Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Secure Checkout</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Complete your shipping and payment configurations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Shipping Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-slate-200/50 dark:border-white/5 bg-white dark:bg-[#101524]/20 space-y-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Truck size={18} className="text-indigo-500" />
              Shipping Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="sm:col-span-2 space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a0d16]/40 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* Address */}
              <div className="sm:col-span-2 space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Address Line</label>
                <div className="relative">
                  <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="123 Main Street, Suite 10"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a0d16]/40 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* City */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">City</label>
                <input
                  type="text"
                  required
                  placeholder="New York"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a0d16]/40 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Postal Code */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Postal / ZIP Code</label>
                <input
                  type="text"
                  required
                  placeholder="10001"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a0d16]/40 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Phone */}
              <div className="sm:col-span-2 space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Phone Number</label>
                <div className="relative">
                  <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a0d16]/40 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-slate-200/50 dark:border-white/5 bg-white dark:bg-[#101524]/20 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <CreditCard size={18} className="text-indigo-500" />
              Mock Payment Method
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              This application is in developer mode. Transactions are simulated automatically. Credit details are not collected or validated.
            </p>
          </div>
        </form>

        {/* Right: Checkout Summary */}
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-slate-200/50 dark:border-white/5 bg-white dark:bg-[#101524]/20 space-y-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200/50 dark:border-white/5 pb-3">
              <ShoppingBag size={18} className="text-indigo-500" />
              Order Review
            </h3>

            {/* List mini products */}
            <div className="space-y-4 max-h-60 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-3 justify-between items-center text-xs">
                  <div className="flex gap-2.5 items-center">
                    <img src={item.productImage} className="h-9 w-9 object-contain bg-slate-50 border rounded-lg p-0.5" />
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-slate-200 line-clamp-1">{item.productTitle}</p>
                      <p className="text-slate-400">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white">${(item.productPrice * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Totals panel */}
            <div className="space-y-3 text-xs pt-4 border-t border-slate-200/50 dark:border-white/5">
              <div className="flex justify-between">
                <span className="text-slate-500">Subtotal</span>
                <span className="font-semibold text-slate-850 dark:text-slate-200">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Shipping</span>
                <span className="font-semibold text-slate-850 dark:text-slate-200">
                  {shippingFee === 0 ? 'Free' : `$${shippingFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Estimated Tax</span>
                <span className="font-semibold text-slate-850 dark:text-slate-200">${estimatedTax.toFixed(2)}</span>
              </div>
              <div className="pt-3 border-t border-slate-200/50 dark:border-white/5 flex justify-between items-end text-sm">
                <span className="text-slate-900 dark:text-white font-bold">Total Bill</span>
                <span className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">
                  ${orderTotal.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Order Submission */}
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="w-full py-3 px-6 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 flex items-center justify-center gap-2 hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>{submitting ? 'Placing Order...' : 'Submit Order'}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
