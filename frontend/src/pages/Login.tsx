import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export const Login: React.FC = () => {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showToast('Please fill out all fields', 'error');
      return;
    }

    setLoading(true);
    try {
      await login({ email, password });
      showToast('Welcome back! Login successful', 'success');
      navigate('/');
    } catch (err: any) {
      showToast(err.message || 'Invalid credentials', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-16 px-4">
      <div className="glass-card rounded-3xl p-8 border border-slate-200/50 dark:border-white/5 bg-white dark:bg-[#101524]/20 shadow-xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Welcome Back</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Sign in to access your cart, check out, and view orders.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a0d16]/40 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a0d16]/40 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Action Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 flex items-center justify-center gap-2 hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50"
          >
            <LogIn size={18} />
            <span>{loading ? 'Signing In...' : 'Sign In'}</span>
          </button>
        </form>

        {/* Footer */}
        <div className="text-center pt-4 border-t border-slate-200/50 dark:border-white/5">
          <p className="text-sm text-slate-500">
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
              Sign Up
            </Link>
          </p>
          
          <div className="mt-4 p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl text-left text-xs space-y-1">
            <p className="font-bold text-indigo-600 dark:text-indigo-400">Demo User Credentials:</p>
            <p className="text-slate-600 dark:text-slate-400">Standard Customer: <code className="bg-slate-100 dark:bg-slate-800 px-1 rounded text-slate-850 dark:text-white">user@ecommerce.com</code> / <code className="bg-slate-100 dark:bg-slate-800 px-1 rounded text-slate-850 dark:text-white">password</code></p>
            <p className="text-slate-600 dark:text-slate-400">Store Administrator: <code className="bg-slate-100 dark:bg-slate-800 px-1 rounded text-slate-850 dark:text-white">admin@ecommerce.com</code> / <code className="bg-slate-100 dark:bg-slate-800 px-1 rounded text-slate-850 dark:text-white">password</code></p>
          </div>
        </div>
      </div>
    </div>
  );
};
