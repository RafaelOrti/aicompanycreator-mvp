import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UsersComponent } from './users/users.component';
import { TransactionsComponent } from './transactions/transactions.component';
import { SettingsComponent } from './settings/settings.component';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard'
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    title: 'Panel Administrativo'
  },
  {
    path: 'users',
    component: UsersComponent,
    title: 'Gestión de Usuarios'
  },
  {
    path: 'transactions',
    component: TransactionsComponent,
    title: 'Transacciones y Planes'
  },
  {
    path: 'settings',
    component: SettingsComponent,
    title: 'Configuración de Plataforma'
  }
];




