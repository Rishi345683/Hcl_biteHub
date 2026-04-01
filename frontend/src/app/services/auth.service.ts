import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuthResponse } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:5000/api/auth';
  private userIdSubject = new BehaviorSubject<number | null>(this.getUserIdFromStorage());
  public userId$ = this.userIdSubject.asObservable();

  constructor(private http: HttpClient) { }

  register(name: string, email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, {
      name,
      email,
      password
    }).pipe(
      tap(response => {
        if (response.success && response.userId) {
          localStorage.setItem('userId', response.userId.toString());
          localStorage.setItem('token', response.token || '');
          this.userIdSubject.next(response.userId);
        }
      })
    );
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, {
      email,
      password
    }).pipe(
      tap(response => {
        if (response.success && response.userId) {
          localStorage.setItem('userId', response.userId.toString());
          localStorage.setItem('token', response.token || '');
          this.userIdSubject.next(response.userId);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('userId');
    localStorage.removeItem('token');
    this.userIdSubject.next(null);
  }

  isLoggedIn(): boolean {
    return !!this.getUserIdFromStorage();
  }

  getUserId(): number | null {
    return this.getUserIdFromStorage();
  }

  private getUserIdFromStorage(): number | null {
    const userId = localStorage.getItem('userId');
    return userId ? parseInt(userId, 10) : null;
  }
}
