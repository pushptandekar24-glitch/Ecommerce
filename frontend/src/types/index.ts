export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  rating: number;
  stockQuantity: number;
}

export interface CartItem {
  id: number;
  productId: number;
  productTitle: string;
  productPrice: number;
  productImage: string;
  quantity: number;
  stockQuantity: number;
}

export interface OrderItem {
  id: number;
  productId: number;
  productTitle: string;
  productImage: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  orderDate: string;
  status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  shippingAddress: string;
  totalPrice: number;
  orderItems: OrderItem[];
  userEmail: string;
  userFullName: string;
}

export interface AuthRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface AuthResponse {
  token: string;
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}
