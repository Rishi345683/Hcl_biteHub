import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
  }

  onSubmit(): void {
    if (!this.email || !this.password) {
      this.error = 'Email and password are required';
      return;
    }

    this.loading = true;
    this.error = '';

    this.authService.login(this.email, this.password).subscribe(
      response => {
        this.loading = false;
        if (response.success) {
          this.router.navigate(['/products']);
        } else {
          this.error = response.message;
        }
      },
      error => {
        this.loading = false;
        this.error = 'Login failed. Please try again.';
      }
    );
  }

  goToRegister(): void {
    this.router.navigate(['/register']);
  }
}
