import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatListModule } from '@angular/material/list';

interface ProjectHistory {
  id: string;
  topic: string;
  date: string;
  status: string;
}

interface SavedProvider {
  name: string;
  expertise: string;
  match: number;
  contactStatus: string;
}

interface ContactStatus {
  provider: string;
  stage: string;
  nextAction: string;
  owner: string;
}

@Component({
  selector: 'app-client-projects',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatListModule
  ],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  readonly history: ProjectHistory[] = [
    { id: 'Búsqueda 001', topic: 'Optimización logística last mile', date: '02/11/2025', status: 'Analizando' },
    { id: 'Proyecto 002', topic: 'Forecast inventario 2025', date: '18/10/2025', status: 'En negociación' },
    { id: 'Búsqueda 003', topic: 'Chatbot soporte B2B', date: '05/10/2025', status: 'Cerrado' }
  ];

  readonly savedProviders: SavedProvider[] = [
    { name: 'LogicAI', expertise: 'Forecast predictivo en retail', match: 93, contactStatus: 'Propuesta recibida' },
    { name: 'OptFlow', expertise: 'Optimización de rutas', match: 89, contactStatus: 'Reunión agendada' },
    { name: 'GroqFlow', expertise: 'Chatbots generativos', match: 87, contactStatus: 'Pendiente de briefing' }
  ];

  readonly contacts: ContactStatus[] = [
    {
      provider: 'LogicAI',
      stage: 'Comparando propuestas',
      nextAction: 'Revisión legal del contrato',
      owner: 'María (CPO)'
    },
    {
      provider: 'OptFlow',
      stage: 'Demo técnica programada',
      nextAction: 'Preparar casos de uso internos',
      owner: 'Jorge (CTO)'
    },
    {
      provider: 'GroqFlow',
      stage: 'Exploración',
      nextAction: 'Compartir requerimientos de soporte',
      owner: 'Ana (CX Lead)'
    }
  ];
}
