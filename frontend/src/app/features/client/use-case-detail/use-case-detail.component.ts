import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-client-use-case-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatTabsModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatCardModule,
    MatDividerModule,
    MatListModule
  ],
  templateUrl: './use-case-detail.component.html',
  styleUrl: './use-case-detail.component.scss'
})
export class UseCaseDetailComponent {
  readonly useCase = {
    title: 'Optimización predictiva de rutas last-mile',
    provider: 'OptFlow',
    match: 92,
    summary:
      'Rediseño de la logística de última milla mediante agentes LangGraph que coordinan decisiones en tiempo real y motor de optimización Groq.',
    objectives: ['Reducir tiempos de entrega', 'Mejorar la ocupación de vehículos', 'Garantizar SLA 99%'],
    kpis: ['-18% tiempos de entrega', '+22% productividad de flota', 'Satisfacción +24pts'],
    timeline: [
      { phase: 'Descubrimiento', duration: '2 semanas' },
      { phase: 'MVP operacional', duration: '6 semanas' },
      { phase: 'Escalado y monitoreo', duration: '4 semanas' }
    ],
    stack: ['LangGraph', 'Groq LPU', 'Vertex AI', 'PostgreSQL', 'dbt', 'Looker Studio'],
    validations: [
      'Evaluaciones reproducibles con métricas semanalmente auditadas',
      'Cumplimiento GDPR y ENS Alto',
      'Reportes automáticos para auditores internos'
    ]
  };

  readonly successStories = [
    {
      client: 'Retail Logistics Iberia',
      summary: 'Implementación multi-país en 3 meses con ROI 5.6x',
      quote:
        'El copiloto de IA coordina 1200 rutas diarias garantizando cumplimiento de plazos con trazabilidad total.'
    },
    {
      client: 'InnoPharma',
      summary: 'Reducción de incidencias críticas en cadena fría',
      quote: 'Automatizamos alertas y acciones con agentes LangGraph conectados a nuestros sensores IoT.'
    }
  ];

  readonly team = [
    { name: 'Laura Méndez', role: 'Lead Data Scientist', expertise: 'Optimización combinatoria' },
    { name: 'Carlos Ruiz', role: 'CTO', expertise: 'Arquitecturas Groq + LangChain' },
    { name: 'Paula Sanz', role: 'Project Manager', expertise: 'Logística de última milla' }
  ];

  readonly references = [
    { label: 'Certificación ISO 27001', icon: 'verified' },
    { label: 'Partner oficial Groq', icon: 'handshake' },
    { label: 'Evaluación Responsible AI aprobada', icon: 'rule' }
  ];
}
