import { Routes } from '@angular/router';
import { authGuard, noAuthGuard } from '@nx-attus/auth';

export const appRoutes: Routes = [
  {
    path: 'login',
    canActivate: [noAuthGuard],
    loadComponent: () => import('@nx-attus/auth').then((m) => m.Login),
  },
  {
    path: 'users',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@nx-attus/feature-users').then((m) => m.UserList),
  },
  { path: '', redirectTo: 'users', pathMatch: 'full' },
  { path: '**', redirectTo: 'users' },
];
