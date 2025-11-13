import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProfileComponent } from './profile/profile.component';
import { UseCasesComponent } from './use-cases/use-cases.component';
import { LeadsComponent } from './leads/leads.component';
import { SubscriptionComponent } from './subscription/subscription.component';

export const PROVIDER_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard'
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    title: 'Panel de Proveedor'
  },
  {
    path: 'profile',
    component: ProfileComponent,
    title: 'Perfil de Empresa'
  },
  {
    path: 'use-cases',
    component: UseCasesComponent,
    title: 'Casos de Uso'
  },
  {
    path: 'leads',
    component: LeadsComponent,
    title: 'Leads y Mensajes'
  },
  {
    path: 'subscription',
    component: SubscriptionComponent,
    title: 'Suscripciones y Facturación'
  }
];




