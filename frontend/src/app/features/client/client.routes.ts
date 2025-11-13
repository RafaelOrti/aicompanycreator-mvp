import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ChatbotComponent } from './chatbot/chatbot.component';
import { ResultsComponent } from './results/results.component';
import { UseCaseDetailComponent } from './use-case-detail/use-case-detail.component';
import { SearchComponent } from './search/search.component';
import { ProjectsComponent } from './projects/projects.component';

export const CLIENT_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard'
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    title: 'Inicio Cliente'
  },
  {
    path: 'chatbot',
    component: ChatbotComponent,
    title: 'Asistente IA'
  },
  {
    path: 'results',
    component: ResultsComponent,
    title: 'Resultados de Búsqueda'
  },
  {
    path: 'use-cases/:id',
    component: UseCaseDetailComponent,
    title: 'Detalle de Caso de Uso'
  },
  {
    path: 'search',
    component: SearchComponent,
    title: 'Búsqueda Manual'
  },
  {
    path: 'projects',
    component: ProjectsComponent,
    title: 'Gestión de Proyectos'
  }
];




