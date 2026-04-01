import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartItem, Product } from '../models/models';
import { OrderService } from '../services/order.service';
import { ProductService } from '../services/product.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  products: { [key: number]: Product } = {};
  loading = false;
  placing = false;
  error = '';

  constructor(
    private orderService: OrderService,
    private productService: ProductService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.loading = true;
    this.cartItems = this.orderService.getCart();

    const productIds = this.cartItems.map(item => item.productId);
    if (productIds.length === 0) {
      this.loading = false;
      return;
    }

    // Load all products
    this.productService.getAllProducts().subscribe(
      products => {
        products.forEach(product => {
          this.products[product.id] = product;
        });
        this.loading = false;
      },
      error => {
        this.error = 'Failed to load products';
        this.loading = false;
      }
    );
  }

  getProduct(productId: number): Product | undefined {
    return this.products[productId];
  }

  getTotalPrice(): number {
    return this.cartItems.reduce((total, item) => {
      const product = this.getProduct(item.productId);
      return total + (product ? product.price * item.quantity : 0);
    }, 0);
  }

  removeItem(productId: number): void {
    this.orderService.removeFromCart(productId);
    this.loadCart();
  }

  updateQuantity(productId: number, newQuantity: number): void {
    if (newQuantity <= 0) {
      this.removeItem(productId);
    } else {
      const item = this.cartItems.find(i => i.productId === productId);
      if (item) {
        item.quantity = newQuantity;
        this.orderService.clearCart();
        this.cartItems.forEach(cartItem => {
          this.orderService.addToCart(cartItem.productId, cartItem.quantity);
        });
      }
    }
  }

  placeOrder(): void {
    const userId = this.authService.getUserId();
    if (!userId) {
      this.error = 'Please login first';
      return;
    }

    if (this.cartItems.length === 0) {
      this.error = 'Cart is empty';
      return;
    }

    this.placing = true;
    this.error = '';

    this.orderService.placeOrder(userId, this.cartItems).subscribe(
      response => {
        this.placing = false;
        if (response.success) {
          this.orderService.clearCart();
          alert('Order placed successfully!');
          this.router.navigate(['/orders']);
        } else {
          this.error = response.message;
        }
      },
      error => {
        this.placing = false;
        this.error = 'Failed to place order. Please try again.';
      }
    );
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }

  goToOrders(): void {
    this.router.navigate(['/orders']);
  }
}
