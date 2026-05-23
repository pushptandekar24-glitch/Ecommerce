import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, Truck, RefreshCw } from 'lucide-react';
import api from '../services/api';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';

export const Home: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await api.get<Product[]>('/products');
        // Grab first 4 items as featured
        setFeaturedProducts(response.data.slice(0, 4));
      } catch (err) {
        console.error('Failed to load featured products', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8 bg-slate-100 dark:bg-[#080b12] transition-colors duration-300">
        {/* Background blobs */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-indigo-500/10 dark:bg-indigo-500/5 blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-80 h-80 rounded-full bg-purple-500/10 dark:bg-purple-500/5 blur-3xl"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-200/50 dark:border-indigo-500/20">
              Introducing Our Summer Release
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              Design the Space <br />
              <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                You Love Living In.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto lg:mx-0">
              Browse our premium collection of noise-canceling headphones, state-of-the-art smartphones, lightweight laptops, athletic footwear, and luxury watches.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to="/shop"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:scale-105"
              >
                <span>Shop Collection</span>
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/shop"
                className="w-full sm:w-auto flex items-center justify-center px-8 py-3.5 bg-white dark:bg-[#141a27] hover:bg-slate-50 dark:hover:bg-[#1b2334] text-slate-700 dark:text-slate-200 font-semibold rounded-xl border border-slate-200 dark:border-white/5 transition-all"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Hero Image / Banner */}
          <div className="relative mx-auto lg:mr-0 max-w-md lg:max-w-none w-full">
            <div className="aspect-square rounded-3xl overflow-hidden glass-card p-4 border border-white/20 shadow-2xl relative">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80"
                alt="Elite Headphones"
                className="object-cover w-full h-full rounded-2xl shadow-md"
              />
              {/* Overlay glass tag */}
              <div className="absolute bottom-8 left-8 right-8 p-4 rounded-2xl glass-card border border-white/20 flex justify-between items-center animate-slide-in">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Elite Wireless Headphones</h4>
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">Summer Special Edition</p>
                </div>
                <span className="text-lg font-extrabold text-slate-900 dark:text-white">$199.99</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values / Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div className="flex items-start gap-4 p-5 rounded-2xl bg-white dark:bg-[#101524]/40 border border-slate-100 dark:border-white/5 shadow-xs">
          <Truck size={24} className="text-indigo-500 shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold text-slate-800 dark:text-slate-200">Free Express Delivery</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Get free delivery on orders above $150. Fast tracking enabled.</p>
          </div>
        </div>
        <div className="flex items-start gap-4 p-5 rounded-2xl bg-white dark:bg-[#101524]/40 border border-slate-100 dark:border-white/5 shadow-xs">
          <Shield size={24} className="text-indigo-500 shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold text-slate-800 dark:text-slate-200">Secure Checkout</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Your payments are secured by bank-grade TLS cryptographic standards.</p>
          </div>
        </div>
        <div className="flex items-start gap-4 p-5 rounded-2xl bg-white dark:bg-[#101524]/40 border border-slate-100 dark:border-white/5 shadow-xs">
          <RefreshCw size={24} className="text-indigo-500 shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold text-slate-800 dark:text-slate-200">Hassle-Free Returns</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">30 days return window. Full money-back warranty if dissatisfied.</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Featured Products</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Top rated and popular choices of this week.</p>
          </div>
          <Link to="/shop" className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 flex items-center gap-1">
            <span>View All</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse rounded-2xl bg-slate-200 dark:bg-white/5 h-80"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
