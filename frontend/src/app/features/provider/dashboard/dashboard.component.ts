import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-provider-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatChipsModule,
    MatListModule,
    MatDividerModule,
    MatProgressBarModule,
    RouterLink
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  readonly kpis = [
    {
      label: 'Visualizaciones de perfil',
      value: 256,
      trend: '+18%',
      icon: 'visibility'
    },
    {
      label: 'Apariciones en búsquedas',
      value: 124,
      trend: '+8%',
      icon: 'search'
    },
    {
      label: 'Casos de uso publicados',
      value: 7,
      trend: 'Nuevo',
      icon: 'description'
    },
    {
      label: 'Leads recibidos este mes',
      value: 12,
      trend: '+3',
      icon: 'forum'
    }
  ];

  readonly quickActions = [
    { label: 'Añadir caso de uso', icon: 'post_add', route: '/provider/use-cases' },
    { label: 'Actualizar perfil', icon: 'badge', route: '/provider/profile' },
    { label: 'Ver mensajes', icon: 'chat', route: '/provider/leads' }
  ];

  readonly notifications = [
    {
      title: 'Solicitud de revisión',
      description: 'El caso “Predicción de demanda retail” está pendiente de revisión.',
      time: 'Hace 2h'
    },
    {
      title: 'Nuevo lead',
      description: 'Grupo Índigo solicita una reunión exploratoria.',
      time: 'Hace 5h'
    },
    {
      title: 'Suscripción exitosa',
      description: 'Tu plan Premium se renovó automáticamente.',
      time: 'Ayer'
    }
  ];

  readonly performance = [
    { label: 'Match con clientes', value: 75 },
    { label: 'Satisfacción de proyectos', value: 92 },
    { label: 'Tiempo medio de respuesta', value: 88 }
  ];
}
