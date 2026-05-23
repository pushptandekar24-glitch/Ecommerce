import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to detail page if clicked from the card
    try {
      await addToCart(product.id, 1);
      showToast(`Added ${product.title} to cart!`, 'success');
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  const isOutOfStock = product.stockQuantity <= 0;

  return (
    <div className="group glass-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full border border-slate-200/50 dark:border-white/5">
      {/* Product Image Link */}
      <Link to={`/products/${product.id}`} className="relative block overflow-hidden aspect-square bg-slate-100 dark:bg-[#141a27]">
        <img
          src={product.imageUrl}
          alt={product.title}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Category Badge */}
        <span className="absolute top-3 left-3 bg-white/80 dark:bg-[#0b0f19]/80 backdrop-blur-md text-[11px] font-bold tracking-wide uppercase px-2.5 py-1 rounded-full text-indigo-600 dark:text-indigo-400 border border-white/20 dark:border-white/5">
          {product.category}
        </span>
        
        {/* Out of stock overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center">
            <span className="bg-rose-600 text-white font-bold text-xs uppercase px-3 py-1.5 rounded-lg tracking-wider">
              Out of stock
            </span>
          </div>
        )}
      </Link>

      {/* Info Body */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2 text-amber-500">
          <Star size={14} className="fill-amber-500" />
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            {product.rating ? product.rating.toFixed(1) : 'N/A'}
          </span>
        </div>

        {/* Title */}
        <Link to={`/products/${product.id}`} className="block mb-2 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
          <h3 className="font-semibold text-slate-800 dark:text-slate-150 line-clamp-1 group-hover:underline">
            {product.title}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2 leading-relaxed flex-grow">
          {product.description}
        </p>

        {/* Bottom pricing / actions */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-200/50 dark:border-white/5">
          <span className="text-lg font-bold text-slate-950 dark:text-white">
            ${product.price.toFixed(2)}
          </span>

          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`p-2 rounded-xl transition-all flex items-center justify-center cursor-pointer
              ${
                isOutOfStock
                  ? 'bg-slate-200 dark:bg-[#141a27] text-slate-400 dark:text-slate-600 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white hover:scale-105 hover:shadow-md hover:shadow-indigo-500/20'
              }`}
            title={isOutOfStock ? 'Out of stock' : 'Add to Cart'}
          >
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
