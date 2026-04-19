import { render, screen, fireEvent } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { Login } from './login';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

describe('Login Component', () => {
  const mockAuthService = {
    login: vi.fn(),
  };
  const mockRouter = {
    navigate: vi.fn(),
  };

  async function setup() {
    return await render(Login, {
      providers: [
        { provide: AuthService, useValue: mockAuthService },
        { provide: Router, useValue: mockRouter },
      ],
    });
  }

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with invalid form and disabled submit button', async () => {
    await setup();
    const submitBtn = screen.getByRole('button', { name: /entrar/i });
    expect((submitBtn as HTMLButtonElement).disabled).toBe(true);
  });

  it('should toggle password visibility when clicking the icon', async () => {
    await setup();
    const passwordInput = screen.getByLabelText(/senha/i);

    const toggleBtn = screen.getByLabelText(/toggle password visibility/i);

    expect(passwordInput.getAttribute('type')).toBe('password');

    await fireEvent.click(toggleBtn);
    expect(passwordInput.getAttribute('type')).toBe('text');
  });

  it('should show email validation error when format is incorrect', async () => {
    const { fixture } = await setup();
    const emailInput = screen.getByLabelText(/e-mail/i);

    await userEvent.type(emailInput, 'invalid-email');
    fireEvent.blur(emailInput);
    fixture.detectChanges();

    expect(
      fixture.componentInstance.form.get('email')?.hasError('email'),
    ).toBeTruthy();
  });

  it('should navigate to /users on successful login', async () => {
    mockAuthService.login.mockReturnValue(true);
    await setup();

    await userEvent.type(screen.getByLabelText(/e-mail/i), 'dev@willian.com');
    await userEvent.type(screen.getByLabelText(/senha/i), 'password123');

    const submitBtn = screen.getByRole('button', { name: /entrar/i });
    await fireEvent.click(submitBtn);

    expect(mockAuthService.login).toHaveBeenCalledWith(
      'dev@willian.com',
      'password123',
    );
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/users']);
  });

  it('should show error message and update signal when login fails', async () => {
    mockAuthService.login.mockReturnValue(false);
    const { fixture } = await setup();

    await userEvent.type(screen.getByLabelText(/e-mail/i), 'wrong@test.com');
    await userEvent.type(screen.getByLabelText(/senha/i), 'any-pass');

    const submitBtn = screen.getByRole('button', { name: /entrar/i });
    await fireEvent.click(submitBtn);

    fixture.detectChanges();

    const errorMsg = screen.getByText(/e-mail ou senha incorretos/i);
    expect(errorMsg).toBeTruthy();
    expect(fixture.componentInstance.loginError()).toBeTruthy();
  });

  it('should not call auth service if form is submitted while invalid', async () => {
    const { fixture } = await setup();
    fixture.componentInstance.submit();
    expect(mockAuthService.login).not.toHaveBeenCalled();
  });
});
