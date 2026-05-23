import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { CartItem } from '../types';
import { useAuth } from './AuthContext';

interface CartContextType {
  cart: CartItem[];
  loading: boolean;
  addToCart: (productId: number, quantity: number) => Promise<void>;
  updateQuantity: (cartItemId: number, quantity: number) => Promise<void>;
  removeFromCart: (cartItemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  const fetchCart = async () => {
    setLoading(true);
    try {
      const response = await api.get<CartItem[]>('/cart');
      setCart(response.data);
    } catch (error) {
      console.error('Failed to fetch cart', error);
    } finally {
      setLoading(false);
    }
  };

  // Sync cart when login status changes
  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      setCart([]);
    }
  }, [isAuthenticated]);

  const addToCart = async (productId: number, quantity: number) => {
    if (!isAuthenticated) throw new Error('Please login to add items to cart');
    
    try {
      const response = await api.post<CartItem>(`/cart/add?productId=${productId}&quantity=${quantity}`);
      // Refresh cart to ensure full sync
      await fetchCart();
    } catch (error: any) {
      const message = error.response?.data || 'Failed to add item to cart';
      throw new Error(message);
    }
  };

  const updateQuantity = async (cartItemId: number, quantity: number) => {
    try {
      await api.put(`/cart/${cartItemId}?quantity=${quantity}`);
      // Optimistically update or just re-fetch
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === cartItemId ? { ...item, quantity } : item
        )
      );
    } catch (error: any) {
      const message = error.response?.data || 'Failed to update quantity';
      throw new Error(message);
    }
  };

  const removeFromCart = async (cartItemId: number) => {
    try {
      await api.delete(`/cart/${cartItemId}`);
      setCart((prevCart) => prevCart.filter((item) => item.id !== cartItemId));
    } catch (error: any) {
      const message = error.response?.data || 'Failed to remove item';
      throw new Error(message);
    }
  };

  const clearCart = async () => {
    try {
      await api.delete('/cart/clear');
      setCart([]);
    } catch (error: any) {
      const message = error.response?.data || 'Failed to clear cart';
      throw new Error(message);
    }
  };

  const cartTotal = cart.reduce((total, item) => total + item.productPrice * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
