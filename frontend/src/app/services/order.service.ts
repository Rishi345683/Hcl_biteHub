import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { CartItem, Order, OrderResponse } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiUrl = 'http://localhost:5000/api/orders';
  private cartSubject = new BehaviorSubject<CartItem[]>(this.getCartFromStorage());
  public cart$ = this.cartSubject.asObservable();

  constructor(private http: HttpClient) { }

  placeOrder(userId: number, items: CartItem[]): Observable<OrderResponse> {
    return this.http.post<OrderResponse>(this.apiUrl, {
      userId,
      items
    });
  }

  getUserOrders(userId: number): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.apiUrl}/${userId}`);
  }

  addToCart(productId: number, quantity: number): void {
    const currentCart = this.cartSubject.value;
    const existingItem = currentCart.find(item => item.productId === productId);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      currentCart.push({ productId, quantity });
    }

    this.cartSubject.next(currentCart);
    this.saveCartToStorage(currentCart);
  }

  removeFromCart(productId: number): void {
    const updatedCart = this.cartSubject.value.filter(item => item.productId !== productId);
    this.cartSubject.next(updatedCart);
    this.saveCartToStorage(updatedCart);
  }

  clearCart(): void {
    this.cartSubject.next([]);
    this.saveCartToStorage([]);
  }

  getCart(): CartItem[] {
    return this.cartSubject.value;
  }

  private saveCartToStorage(cart: CartItem[]): void {
    localStorage.setItem('cart', JSON.stringify(cart));
  }

  private getCartFromStorage(): CartItem[] {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
  }
}
