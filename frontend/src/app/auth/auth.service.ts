import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';

interface LoginResponse {
  token: string;
  email: string;
  role: string;
  expiresAt: string;
}

@Injectable()
export class AuthService {
  private readonly tokenKey = 'kanban_token';
  private readonly expiresKey = 'kanban_token_expires';
  private readonly roleKey = 'kanban_role';
  private readonly apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient, private router: Router) {}

  login(email: string, password: string) {
    return this.http.post<LoginResponse>(`${this.apiUrl}/auth/login`, { email, password })
      .pipe(
        tap(res => {
          localStorage.setItem(this.tokenKey, res.token);
          localStorage.setItem(this.expiresKey, res.expiresAt);
          localStorage.setItem(this.roleKey, res.role);
        })
      );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.expiresKey);
    localStorage.removeItem(this.roleKey);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getRole(): string | null {
    return localStorage.getItem(this.roleKey);
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    const expires = localStorage.getItem(this.expiresKey);
    if (!token || !expires) {
      return false;
    }
    const expDate = new Date(expires);
    return expDate > new Date();
  }
}

