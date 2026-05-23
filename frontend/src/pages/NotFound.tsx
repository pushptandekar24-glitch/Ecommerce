import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="max-w-md mx-auto px-4 py-20 text-center space-y-6">
      <div className="mx-auto h-24 w-24 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-indigo-500 animate-bounce">
        <Compass size={48} className="stroke-1" />
      </div>
      
      <div className="space-y-2">
        <h1 className="text-6xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
          404
        </h1>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
          Page Not Found
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
      </div>

      <div className="pt-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-all shadow-md shadow-indigo-500/10"
        >
          <span>Return Home</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
};
