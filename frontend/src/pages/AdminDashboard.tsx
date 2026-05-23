import React, { useEffect, useState } from 'react';
import { LayoutDashboard, Package, ShoppingCart, Plus, Edit2, Trash2, DollarSign, Database, X, ClipboardList } from 'lucide-react';
import api from '../services/api';
import { Product, Order } from '../types';
import { useToast } from '../context/ToastContext';

export const AdminDashboard: React.FC = () => {
  const { showToast } = useToast();
  
  // Tab states
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  
  // Data list states
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form States (Product)
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [stockQuantity, setStockQuantity] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [rating, setRating] = useState('4.5');

  // Load dashboard data
  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const prodRes = await api.get<Product[]>('/products');
      setProducts(prodRes.data);
      
      const orderRes = await api.get<Order[]>('/orders');
      setOrders(orderRes.data);
    } catch (err) {
      console.error('Failed to load dashboard data', err);
      showToast('Error loading dashboard assets', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  // Open Add modal
  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setTitle('');
    setCategory('');
    setPrice('');
    setStockQuantity('');
    setDescription('');
    setImageUrl('');
    setRating('4.5');
    setIsModalOpen(true);
  };

  // Open Edit modal
  const handleOpenEditModal = (product: Product) => {
    setEditingProduct(product);
    setTitle(product.title);
    setCategory(product.category);
    setPrice(product.price.toString());
    setStockQuantity(product.stockQuantity.toString());
    setDescription(product.description || '');
    setImageUrl(product.imageUrl || '');
    setRating(product.rating ? product.rating.toString() : '4.5');
    setIsModalOpen(true);
  };

  // Submit Product Form (Add / Edit)
  const handleSubmitProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !category || !price || !stockQuantity) {
      showToast('Please fill out all required fields', 'error');
      return;
    }

    const payload = {
      title,
      category,
      price: parseFloat(price),
      stockQuantity: parseInt(stockQuantity),
      description,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500', // fallback placeholder
      rating: parseFloat(rating),
    };

    try {
      if (editingProduct) {
        await api.put(`/products/${editingProduct.id}`, payload);
        showToast('Product updated successfully', 'success');
      } else {
        await api.post('/products', payload);
        showToast('Product added successfully', 'success');
      }
      setIsModalOpen(false);
      loadDashboardData();
    } catch (err: any) {
      showToast(err.response?.data || 'Failed to submit product data', 'error');
    }
  };

  // Delete product
  const handleDeleteProduct = async (id: number, title: string) => {
    if (window.confirm(`Are you sure you want to delete product: "${title}"?`)) {
      try {
        await api.delete(`/products/${id}`);
        showToast('Product deleted', 'success');
        loadDashboardData();
      } catch (err: any) {
        showToast(err.response?.data || 'Failed to delete product', 'error');
      }
    }
  };

  // Update order status
  const handleUpdateOrderStatus = async (orderId: number, newStatus: string) => {
    try {
      await api.put(`/orders/${orderId}/status?status=${newStatus}`);
      showToast(`Updated status of Order #${orderId} to ${newStatus}`, 'success');
      loadDashboardData();
    } catch (err: any) {
      showToast(err.response?.data || 'Failed to update order status', 'error');
    }
  };

  // Stats Calculations
  const totalRevenue = orders
    .filter(o => o.status !== 'CANCELLED')
    .reduce((sum, o) => sum + o.totalPrice, 0);

  const totalSales = orders.length;
  const totalProducts = products.length;
  const totalStock = products.reduce((sum, p) => sum + p.stockQuantity, 0);

  if (loading && products.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0a0d16]">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-indigo-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <LayoutDashboard size={30} className="text-indigo-500" />
            Admin Portal
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage catalog listings, order logistics, and review metrics.</p>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total Revenue */}
        <div className="glass-card rounded-2xl p-5 border border-slate-200/50 dark:border-white/5 bg-white dark:bg-[#101524]/20 flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/5 text-emerald-500 flex items-center justify-center">
            <DollarSign size={22} />
          </div>
          <div>
            <span className="text-xs text-slate-450 dark:text-slate-400 font-medium">Total Revenue</span>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">${totalRevenue.toFixed(2)}</h3>
          </div>
        </div>

        {/* Total Sales */}
        <div className="glass-card rounded-2xl p-5 border border-slate-200/50 dark:border-white/5 bg-white dark:bg-[#101524]/20 flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/5 text-indigo-500 flex items-center justify-center">
            <ShoppingCart size={22} />
          </div>
          <div>
            <span className="text-xs text-slate-450 dark:text-slate-400 font-medium">Total Orders</span>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">{totalSales}</h3>
          </div>
        </div>

        {/* Products Count */}
        <div className="glass-card rounded-2xl p-5 border border-slate-200/50 dark:border-white/5 bg-white dark:bg-[#101524]/20 flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-purple-500/10 dark:bg-purple-500/5 text-purple-500 flex items-center justify-center">
            <Package size={22} />
          </div>
          <div>
            <span className="text-xs text-slate-450 dark:text-slate-400 font-medium">Unique Items</span>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">{totalProducts}</h3>
          </div>
        </div>

        {/* Total Stock */}
        <div className="glass-card rounded-2xl p-5 border border-slate-200/50 dark:border-white/5 bg-white dark:bg-[#101524]/20 flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-amber-500/10 dark:bg-amber-500/5 text-amber-500 flex items-center justify-center">
            <Database size={22} />
          </div>
          <div>
            <span className="text-xs text-slate-450 dark:text-slate-400 font-medium">Inventory Stock</span>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">{totalStock} units</h3>
          </div>
        </div>

      </div>

      {/* Tabs Control */}
      <div className="flex border-b border-slate-200/50 dark:border-white/5">
        <button
          onClick={() => setActiveTab('products')}
          className={`px-6 py-3 font-semibold text-sm transition-colors border-b-2 cursor-pointer
            ${
              activeTab === 'products'
                ? 'border-indigo-500 text-indigo-600 dark:text-indigo-455'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
        >
          Product Management
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-6 py-3 font-semibold text-sm transition-colors border-b-2 cursor-pointer
            ${
              activeTab === 'orders'
                ? 'border-indigo-500 text-indigo-600 dark:text-indigo-455'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
        >
          Customer Orders ({orders.length})
        </button>
      </div>

      {/* Grid Content */}
      <div className="animate-slide-in">
        {activeTab === 'products' ? (
          <div className="space-y-4">
            {/* Action Bar */}
            <div className="flex justify-end">
              <button
                onClick={handleOpenAddModal}
                className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl transition-all shadow-md cursor-pointer"
              >
                <Plus size={16} />
                <span>Add New Product</span>
              </button>
            </div>

            {/* Products Table */}
            <div className="glass-card rounded-2xl border border-slate-200/50 dark:border-white/5 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="bg-slate-100/50 dark:bg-white/2 border-b border-slate-200/50 dark:border-white/5 text-slate-450 font-bold uppercase tracking-wider text-[10px]">
                      <th className="py-4 px-5">Image</th>
                      <th className="py-4 px-5">Product Info</th>
                      <th className="py-4 px-5">Category</th>
                      <th className="py-4 px-5">Unit Price</th>
                      <th className="py-4 px-5">Stock Level</th>
                      <th className="py-4 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/50 dark:divide-white/5 text-slate-700 dark:text-slate-300">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/20 dark:hover:bg-white/1 transition-colors">
                        <td className="py-4 px-5">
                          <img src={p.imageUrl} className="h-10 w-10 object-contain bg-white border rounded-lg p-0.5 shrink-0" />
                        </td>
                        <td className="py-4 px-5 font-bold text-slate-900 dark:text-white max-w-[200px] truncate">
                          {p.title}
                        </td>
                        <td className="py-4 px-5">
                          <span className="bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold px-2 py-0.5 rounded-md border border-slate-200/50 dark:border-white/5">
                            {p.category}
                          </span>
                        </td>
                        <td className="py-4 px-5 font-bold">${p.price.toFixed(2)}</td>
                        <td className="py-4 px-5">
                          <span
                            className={`font-semibold ${
                              p.stockQuantity <= 0 ? 'text-rose-500' : p.stockQuantity < 5 ? 'text-amber-500' : 'text-emerald-500'
                            }`}
                          >
                            {p.stockQuantity} Left
                          </span>
                        </td>
                        <td className="py-4 px-5 text-right space-x-2 shrink-0">
                          <button
                            onClick={() => handleOpenEditModal(p)}
                            className="p-2 text-indigo-500 hover:text-indigo-700 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-lg transition-colors cursor-pointer"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id, p.title)}
                            className="p-2 text-rose-500 hover:text-rose-700 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          /* Orders Table */
          <div className="glass-card rounded-2xl border border-slate-200/50 dark:border-white/5 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100/50 dark:bg-white/2 border-b border-slate-200/50 dark:border-white/5 text-slate-450 font-bold uppercase tracking-wider text-[10px]">
                    <th className="py-4 px-5">Order Reference</th>
                    <th className="py-4 px-5">Customer details</th>
                    <th className="py-4 px-5">Order Date</th>
                    <th className="py-4 px-5">Grand Total</th>
                    <th className="py-4 px-5">Logistics Status</th>
                    <th className="py-4 px-5 text-right">Logistics Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/50 dark:divide-white/5 text-slate-700 dark:text-slate-300">
                  {orders.map((o) => (
                    <tr key={o.id} className="hover:bg-slate-50/20 dark:hover:bg-white/1 transition-colors">
                      <td className="py-4 px-5 font-bold text-slate-900 dark:text-white">Order #{o.id}</td>
                      <td className="py-4 px-5">
                        <div>
                          <p className="font-bold text-slate-800 dark:text-slate-200">{o.userFullName}</p>
                          <p className="text-xs text-slate-400 truncate max-w-[150px]">{o.userEmail}</p>
                        </div>
                      </td>
                      <td className="py-4 px-5 text-slate-500">
                        {new Date(o.orderDate).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-5 font-bold text-indigo-600 dark:text-indigo-400">${o.totalPrice.toFixed(2)}</td>
                      <td className="py-4 px-5">
                        <span
                          className={`text-xs font-bold px-2 py-0.5 rounded-full border
                            ${
                              o.status === 'PENDING'
                                ? 'bg-amber-500/10 border-amber-500/20 text-amber-600 dark:text-amber-400'
                                : o.status === 'PROCESSING'
                                ? 'bg-blue-500/10 border-blue-500/20 text-blue-600 dark:text-blue-400'
                                : o.status === 'SHIPPED'
                                ? 'bg-purple-500/10 border-purple-500/20 text-purple-600 dark:text-purple-400'
                                : o.status === 'DELIVERED'
                                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                                : 'bg-rose-500/10 border-rose-500/20 text-rose-600'
                            }`}
                        >
                          {o.status}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <select
                          value={o.status}
                          onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                          className="bg-white dark:bg-[#101524]/60 text-slate-700 dark:text-slate-205 border border-slate-200 dark:border-white/10 px-2.5 py-1.5 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all cursor-pointer"
                        >
                          <option value="PENDING">PENDING</option>
                          <option value="PROCESSING">PROCESSING</option>
                          <option value="SHIPPED">SHIPPED</option>
                          <option value="DELIVERED">DELIVERED</option>
                          <option value="CANCELLED">CANCELLED</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* CRUD Product Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-slide-in">
          <div className="glass-dropdown max-w-lg w-full rounded-2xl shadow-2xl p-6 border border-slate-200/50 dark:border-white/10 max-h-[90vh] overflow-y-auto space-y-4">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center border-b border-slate-200/50 dark:border-white/5 pb-3">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <ClipboardList size={20} className="text-indigo-500" />
                {editingProduct ? 'Edit Catalog Product' : 'Add New Catalog Product'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 rounded-lg cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmitProduct} className="space-y-4 text-left">
              
              {/* Title */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Product Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Aura Smart Watch"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a0d16]/40 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Category */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Category *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Accessories"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a0d16]/40 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  />
                </div>
                
                {/* Rating */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Rating (0-5)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a0d16]/40 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  />
                </div>

                {/* Price */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="e.g. 129.99"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a0d16]/40 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  />
                </div>

                {/* Stock */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Stock Qty *</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 15"
                    value={stockQuantity}
                    onChange={(e) => setStockQuantity(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a0d16]/40 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  />
                </div>
              </div>

              {/* Image URL */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Image Resource URL</label>
                <input
                  type="text"
                  placeholder="https://example.com/item.jpg"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a0d16]/40 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Detailed Description</label>
                <textarea
                  rows={3}
                  placeholder="Tell customers more about this item..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0a0d16]/40 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-3 justify-end pt-4 border-t border-slate-200/50 dark:border-white/5">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md transition-all cursor-pointer"
                >
                  {editingProduct ? 'Save Changes' : 'Publish Product'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
};
