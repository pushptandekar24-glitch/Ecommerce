import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, CreditCard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export const Cart: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, clearCart, cartTotal, loading } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleUpdateQuantity = async (cartItemId: number, currentQty: number, change: number, stockQty: number) => {
    const newQty = currentQty + change;
    if (newQty < 1) return;
    if (newQty > stockQty) {
      showToast(`Cannot exceed available stock (${stockQty})`, 'info');
      return;
    }
    try {
      await updateQuantity(cartItemId, newQty);
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  const handleRemoveItem = async (cartItemId: number, title: string) => {
    try {
      await removeFromCart(cartItemId);
      showToast(`Removed ${title} from cart`, 'success');
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to empty your shopping cart?')) {
      try {
        await clearCart();
        showToast('Cleared shopping cart', 'success');
      } catch (err: any) {
        showToast(err.message, 'error');
      }
    }
  };

  if (loading && cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0a0d16]">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-indigo-500 border-t-transparent"></div>
      </div>
    );
  }

  // Calculate Shipping fee
  const shippingFee = cartTotal >= 150 || cartTotal === 0 ? 0.0 : 9.99;
  const estimatedTax = cartTotal * 0.08; // 8% sales tax
  const orderTotal = cartTotal + shippingFee + estimatedTax;

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="mx-auto h-20 w-20 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-400">
          <ShoppingBag size={40} className="stroke-1" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Your Shopping Cart is Empty</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Looks like you haven't added anything to your cart yet. Head over to our shop and explore!
          </p>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-all shadow-md shadow-indigo-500/10"
        >
          <span>Continue Shopping</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Shopping Cart</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Review and manage your selected items.</p>
        </div>
        <button
          onClick={handleClearCart}
          className="text-sm font-semibold text-rose-600 dark:text-rose-450 hover:underline cursor-pointer"
        >
          Clear All Items
        </button>
      </div>

      {/* Cart Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Items List */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="glass-card rounded-2xl p-4 sm:p-5 border border-slate-200/50 dark:border-white/5 flex flex-col sm:flex-row gap-4 items-center justify-between bg-white dark:bg-[#101524]/20"
            >
              {/* Product Thumbnail and Title */}
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className="h-20 w-20 shrink-0 rounded-xl overflow-hidden bg-slate-50 border border-slate-200/50 dark:border-white/5 p-2 flex items-center justify-center">
                  <img src={item.productImage} alt={item.productTitle} className="object-contain max-h-full max-w-full" />
                </div>
                <div>
                  <Link
                    to={`/products/${item.productId}`}
                    className="font-bold text-slate-800 dark:text-slate-150 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors line-clamp-1"
                  >
                    {item.productTitle}
                  </Link>
                  <p className="text-xs text-slate-400 dark:text-slate-550 mt-1">Category Item</p>
                  <span className="text-sm font-bold text-slate-950 dark:text-white sm:hidden mt-2 block">
                    ${item.productPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Quantity Controls and Totals */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-200/50 dark:border-white/5">
                
                {/* Price (Desktop) */}
                <div className="hidden sm:block text-right">
                  <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Unit Price</span>
                  <p className="font-bold text-slate-850 dark:text-slate-200 mt-0.5">${item.productPrice.toFixed(2)}</p>
                </div>

                {/* Controls */}
                <div className="flex items-center border border-slate-200 dark:border-white/10 rounded-lg bg-white dark:bg-[#101524]/60 overflow-hidden shrink-0">
                  <button
                    onClick={() => handleUpdateQuantity(item.id, item.quantity, -1, item.stockQuantity)}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 transition-colors cursor-pointer"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="px-3 py-0.5 text-xs font-bold text-slate-800 dark:text-slate-250 w-8 text-center select-none">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => handleUpdateQuantity(item.id, item.quantity, 1, item.stockQuantity)}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 transition-colors cursor-pointer"
                  >
                    <Plus size={12} />
                  </button>
                </div>

                {/* Subtotal */}
                <div className="text-right min-w-[70px]">
                  <span className="hidden sm:block text-sm font-semibold text-slate-500 dark:text-slate-400">Subtotal</span>
                  <p className="font-extrabold text-indigo-600 dark:text-indigo-400 mt-0.5">
                    ${(item.productPrice * item.quantity).toFixed(2)}
                  </p>
                </div>

                {/* Remove */}
                <button
                  onClick={() => handleRemoveItem(item.id, item.productTitle)}
                  className="p-2 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl transition-all cursor-pointer"
                  title="Remove Item"
                >
                  <Trash2 size={16} />
                </button>

              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Checkout Summary Card */}
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-slate-200/50 dark:border-white/5 bg-white dark:bg-[#101524]/20 space-y-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <CreditCard size={18} className="text-indigo-500" />
              Order Summary
            </h3>
            
            {/* Calculation details */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Subtotal</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Shipping</span>
                <span className="font-bold text-slate-850 dark:text-slate-200">
                  {shippingFee === 0 ? (
                    <span className="text-emerald-500 font-bold uppercase text-xs">Free Shipping</span>
                  ) : (
                    `$${shippingFee.toFixed(2)}`
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Estimated Tax</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">${estimatedTax.toFixed(2)}</span>
              </div>
              {shippingFee > 0 && (
                <p className="text-[11px] text-indigo-600 dark:text-indigo-400 font-medium">
                  Add ${(150 - cartTotal).toFixed(2)} more to qualify for Free Express Shipping!
                </p>
              )}
              <div className="pt-4 border-t border-slate-200/50 dark:border-white/5 flex justify-between items-end">
                <span className="text-base font-bold text-slate-900 dark:text-white">Order Total</span>
                <span className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
                  ${orderTotal.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Action Checkout */}
            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-3.5 px-6 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 flex items-center justify-center gap-2 hover:scale-[1.02] transition-all cursor-pointer"
            >
              <span>Secure Checkout</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
