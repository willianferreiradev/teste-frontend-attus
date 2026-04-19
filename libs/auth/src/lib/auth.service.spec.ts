import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  const mockRouter = {
    navigate: vi.fn(),
  };

  const AUTH_KEY = 'attus_auth';

  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();

    TestBed.configureTestingModule({
      providers: [AuthService, { provide: Router, useValue: mockRouter }],
    });

    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize isAuthenticated as false when no token in localStorage', () => {
    expect(service.isAuthenticated()).toBe(false);
  });

  describe('login', () => {
    it('should return true, set localStorage and update signal on valid credentials', () => {
      const result = service.login('admin@attus.com', '123456');

      expect(result).toBe(true);
      expect(localStorage.getItem(AUTH_KEY)).toBe('true');
      expect(service.isAuthenticated()).toBe(true);
    });

    it('should return false and not update state on invalid credentials', () => {
      const result = service.login('wrong@email.com', '000000');

      expect(result).toBe(false);
      expect(localStorage.getItem(AUTH_KEY)).toBeNull();
      expect(service.isAuthenticated()).toBe(false);
    });
  });

  describe('logout', () => {
    it('should remove item from localStorage, update signal and navigate to login', () => {
      localStorage.setItem(AUTH_KEY, 'true');
      service.isAuthenticated.set(true);

      service.logout();

      expect(localStorage.getItem(AUTH_KEY)).toBeNull();
      expect(service.isAuthenticated()).toBe(false);
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/login']);
    });
  });
});
