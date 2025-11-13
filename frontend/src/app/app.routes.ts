import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';

export const routes: Routes = [
  {
    path: '',
    component: LoginComponent,
    title: 'Iniciar Sesión'
  },
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES)
  },
  {
    path: 'provider',
    loadChildren: () =>
      import('./features/provider/provider.routes').then(
        (m) => m.PROVIDER_ROUTES
      )
  },
  {
    path: 'client',
    loadChildren: () =>
      import('./features/client/client.routes').then((m) => m.CLIENT_ROUTES)
  },
  {
    path: 'admin',
    loadChildren: () =>
      import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
