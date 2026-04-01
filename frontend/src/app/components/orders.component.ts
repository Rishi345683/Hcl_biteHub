import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Order, OrderItem, Product } from '../models/models';
import { OrderService } from '../services/order.service';
import { ProductService } from '../services/product.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  products: { [key: number]: Product } = {};
  loading = false;
  error = '';

  constructor(
    private orderService: OrderService,
    private productService: ProductService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    const userId = this.authService.getUserId();
    if (!userId) {
      this.error = 'Please login first';
      return;
    }

    this.loading = true;
    this.error = '';

    // Load all products first
    this.productService.getAllProducts().subscribe(
      products => {
        products.forEach(product => {
          this.products[product.id] = product;
        });

        // Then load orders
        this.orderService.getUserOrders(userId).subscribe(
          orders => {
            this.orders = orders;
            this.loading = false;
          },
          error => {
            this.error = 'Failed to load orders';
            this.loading = false;
          }
        );
      },
      error => {
        this.error = 'Failed to load products';
        this.loading = false;
      }
    );
  }

  getProductName(productId: number): string {
    return this.products[productId]?.name || 'Unknown Product';
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  goToProducts(): void {
    this.router.navigate(['/products']);
  }

  goToCart(): void {
    this.router.navigate(['/cart']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
