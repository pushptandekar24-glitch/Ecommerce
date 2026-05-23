import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Star, ShoppingCart, Plus, Minus, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import api from '../services/api';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get<Product>(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error('Failed to load product', err);
        showToast('Product not found!', 'error');
        navigate('/shop');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, navigate, showToast]);

  const handleIncrement = () => {
    if (!product) return;
    if (quantity < product.stockQuantity) {
      setQuantity((prev) => prev + 1);
    } else {
      showToast(`Cannot select more than available stock (${product.stockQuantity})`, 'info');
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = async () => {
    if (!product) return;
    setAdding(true);
    try {
      await addToCart(product.id, quantity);
      showToast(`Added ${quantity} ${product.title}(s) to cart!`, 'success');
    } catch (err: any) {
      showToast(err.message, 'error');
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0a0d16]">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-indigo-500 border-t-transparent"></div>
      </div>
    );
  }

  if (!product) return null;

  const isOutOfStock = product.stockQuantity <= 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back button */}
      <div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to Catalog</span>
        </Link>
      </div>

      {/* Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Image Container */}
        <div className="glass-card rounded-3xl overflow-hidden p-6 border border-slate-200/50 dark:border-white/5 flex items-center justify-center bg-white dark:bg-[#0f1422]/30 aspect-square max-h-[500px]">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="object-contain w-full h-full max-h-[420px] rounded-2xl group-hover:scale-105 transition-transform"
          />
        </div>

        {/* Right: Product Details */}
        <div className="flex flex-col justify-between py-2 space-y-6">
          <div className="space-y-4">
            <span className="inline-block bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-indigo-100 dark:border-indigo-500/20">
              {product.category}
            </span>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {product.title}
            </h1>

            {/* Rating and Stock */}
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center gap-1.5 text-amber-500">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={16}
                      className={
                        star <= Math.round(product.rating || 0)
                          ? 'fill-amber-500 text-amber-500'
                          : 'text-slate-350 dark:text-slate-600'
                      }
                    />
                  ))}
                </div>
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {product.rating ? product.rating.toFixed(1) : 'N/A'} Rating
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    isOutOfStock ? 'bg-rose-500' : product.stockQuantity < 5 ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                ></span>
                <span className="text-slate-600 dark:text-slate-400 font-medium">
                  {isOutOfStock
                    ? 'Out of Stock'
                    : product.stockQuantity < 5
                    ? `Only ${product.stockQuantity} items left!`
                    : `In Stock: ${product.stockQuantity} available`}
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="text-3xl font-extrabold text-slate-950 dark:text-white">
              ${product.price.toFixed(2)}
            </div>

            {/* Description */}
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
              {product.description}
            </p>
          </div>

          {/* Add block */}
          <div className="space-y-6 pt-6 border-t border-slate-200/50 dark:border-white/5">
            {!isOutOfStock && (
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-350">Quantity:</span>
                <div className="flex items-center border border-slate-200 dark:border-white/10 rounded-xl bg-white dark:bg-[#101524]/60 overflow-hidden">
                  <button
                    onClick={handleDecrement}
                    className="p-2.5 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 transition-colors cursor-pointer"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="px-4 py-1 text-sm font-bold text-slate-800 dark:text-slate-250 w-10 text-center select-none">
                    {quantity}
                  </span>
                  <button
                    onClick={handleIncrement}
                    className="p-2.5 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 transition-colors cursor-pointer"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock || adding}
                className={`w-full sm:flex-1 py-4 px-6 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg transition-all duration-300 cursor-pointer
                  ${
                    isOutOfStock
                      ? 'bg-slate-250 dark:bg-[#141a27] text-slate-450 dark:text-slate-600 cursor-not-allowed shadow-none'
                      : 'bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:scale-[1.02]'
                  }`}
              >
                <ShoppingCart size={18} />
                <span>{isOutOfStock ? 'Sold Out' : adding ? 'Adding to Cart...' : 'Add to Shopping Cart'}</span>
              </button>
            </div>

            {/* Quality Badges */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200/50 dark:border-white/5 text-center text-xs text-slate-500">
              <div className="flex flex-col items-center gap-1.5">
                <ShieldCheck size={18} className="text-indigo-500" />
                <span className="font-semibold text-slate-700 dark:text-slate-350">1 Year Warranty</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Truck size={18} className="text-indigo-500" />
                <span className="font-semibold text-slate-700 dark:text-slate-350">Express Ship</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <RotateCcw size={18} className="text-indigo-500" />
                <span className="font-semibold text-slate-700 dark:text-slate-350">30 Day Return</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
