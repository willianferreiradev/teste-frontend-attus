import { Routes } from '@angular/router';
import { noAuthGuard } from '@nx-attus/auth';

export const appRoutes: Routes = [
  {
    path: 'login',
    canActivate: [noAuthGuard],
    loadComponent: () => import('@nx-attus/auth').then((m) => m.Login),
  },
  { path: '', redirectTo: 'users', pathMatch: 'full' },
  { path: '**', redirectTo: 'users' },
];
