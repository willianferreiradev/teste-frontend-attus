import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

const MOCK_USER = { email: 'admin@attus.com', password: '123456' };
const AUTH_KEY = 'attus_auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly router = inject(Router);

  readonly isAuthenticated = signal(!!localStorage.getItem(AUTH_KEY));

  login(email: string, password: string): boolean {
    if (email === MOCK_USER.email && password === MOCK_USER.password) {
      localStorage.setItem(AUTH_KEY, 'true');
      this.isAuthenticated.set(true);
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem(AUTH_KEY);
    this.isAuthenticated.set(false);
    this.router.navigate(['/login']);
  }
}
