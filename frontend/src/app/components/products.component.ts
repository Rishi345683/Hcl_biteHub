import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../models/models';
import { ProductService } from '../services/product.service';
import { OrderService } from '../services/order.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  error = '';
  selectedCategory = 'All';
  quantities: { [key: number]: number } = {};

  constructor(
    private productService: ProductService,
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.error = '';

    this.productService.getAllProducts().subscribe(
      products => {
        this.products = products;
        this.loading = false;
      },
      error => {
        this.error = 'Failed to load products';
        this.loading = false;
      }
    );
  }

  getFilteredProducts(): Product[] {
    if (this.selectedCategory === 'All') {
      return this.products;
    }
    return this.products.filter(p => p.category === this.selectedCategory);
  }

  getCategories(): string[] {
    const categories = new Set(this.products.map(p => p.category));
    return ['All', ...Array.from(categories)];
  }

  addToCart(product: Product): void {
    const quantity = this.quantities[product.id] || 1;
    if (quantity > 0 && quantity <= product.stock) {
      this.orderService.addToCart(product.id, quantity);
      this.quantities[product.id] = 1;
      alert(`${product.name} added to cart!`);
    } else {
      alert('Invalid quantity');
    }
  }

  goToCart(): void {
    this.router.navigate(['/cart']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  goToOrders(): void {
    this.router.navigate(['/orders']);
  }
}
