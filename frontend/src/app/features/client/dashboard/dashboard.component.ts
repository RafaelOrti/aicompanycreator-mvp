import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-client-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDividerModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  readonly quickPrompts = [
    'Quiero reducir los tiempos de entrega en retail',
    'Necesito automatizar procesos de compras',
    'Busco un chatbot para soporte B2B',
    '¿Qué casos de IA generativa aplican a mi industria?'
  ];

  readonly recommendedCases = [
    {
      title: 'Predicción de rotación logística',
      provider: 'LogicAI',
      match: 93,
      kpis: ['-18% tiempos de entrega', '+22% precisión']
    },
    {
      title: 'Asignación dinámica de rutas con IA',
      provider: 'OptFlow',
      match: 88,
      kpis: ['ROI 6.5x', 'SLA 99.1%']
    },
    {
      title: 'Chatbot experto en supply chain',
      provider: 'InnTech',
      match: 84,
      kpis: ['Satisfacción +26pts', 'Tickets -41%']
    }
  ];

  readonly featuredProviders = [
    { name: 'LogicAI', focus: 'Logística predictiva', rating: 4.8 },
    { name: 'OptFlow', focus: 'Optimización combinatoria', rating: 4.6 },
    { name: 'GroqFlow', focus: 'IA generativa en tiempo real', rating: 4.7 }
  ];
}
