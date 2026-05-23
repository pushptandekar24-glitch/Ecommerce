import React from 'react';
import { ShoppingBag, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-white">
            <ShoppingBag className="text-indigo-500 shrink-0" size={24} />
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">AURA SHOP</span>
          </Link>
          <p className="text-sm">
            Experience premium curated hardware, apparel, and lifestyle items. Built for creators, athletes, and designers.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-indigo-400 transition-colors" aria-label="Facebook">
              <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/></svg>
            </a>
            <a href="#" className="hover:text-indigo-400 transition-colors" aria-label="Twitter">
              <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
            </a>
            <a href="#" className="hover:text-indigo-400 transition-colors" aria-label="Instagram">
              <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Shopping</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/shop" className="hover:text-indigo-400 transition-colors">Browse Catalog</Link></li>
            <li><Link to="/cart" className="hover:text-indigo-400 transition-colors">Shopping Cart</Link></li>
            <li><Link to="/orders" className="hover:text-indigo-400 transition-colors">Order Tracking</Link></li>
            <li><Link to="#" className="hover:text-indigo-400 transition-colors">Sales & Offers</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Returns & Exchanges</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Shipping Information</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">FAQ</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Company</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-indigo-400 shrink-0" />
              <span>100 Aura Boulevard, Suite 500, NY</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-indigo-400 shrink-0" />
              <span>+1 (555) 019-2834</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-indigo-400 shrink-0" />
              <span>support@aurashop.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-900 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} Aura Shop. All rights reserved. Made with love.</p>
      </div>
    </footer>
  );
};
