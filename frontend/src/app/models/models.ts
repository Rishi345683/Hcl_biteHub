export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  brand: string;
  packaging: string;
  price: number;
  stock: number;
}

export interface CartItem {
  productId: number;
  quantity: number;
  product?: Product;
}

export interface Order {
  id: number;
  userId: number;
  totalAmount: number;
  createdAt: string;
  orderItems?: OrderItem[];
}

export interface OrderItem {
  id: number;
  orderId: number;
  productId: number;
  quantity: number;
  price: number;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  userId?: number;
  token?: string;
}

export interface OrderResponse {
  success: boolean;
  message: string;
  orderId?: number;
  totalAmount?: number;
}
