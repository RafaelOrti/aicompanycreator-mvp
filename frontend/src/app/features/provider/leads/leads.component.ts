import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

interface LeadConversation {
  author: 'cliente' | 'proveedor';
  message: string;
  timestamp: string;
}

interface LeadItem {
  id: string;
  company: string;
  projectName: string;
  status: 'Nuevo' | 'Contactado' | 'En negociación' | 'Cerrado';
  priority: 'Alta' | 'Media' | 'Baja';
  kpiFocus: string[];
  summary: string;
  lastActivity: string;
  conversation: LeadConversation[];
}

@Component({
  selector: 'app-provider-leads',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatListModule,
    MatChipsModule,
    MatIconModule,
    MatButtonModule,
    MatDividerModule,
    MatInputModule,
    MatButtonToggleModule
  ],
  templateUrl: './leads.component.html',
  styleUrl: './leads.component.scss'
})
export class LeadsComponent {
  private readonly fb = new FormBuilder();

  readonly filters = this.fb.nonNullable.group({
    search: [''],
    status: ['Todos']
  });

  readonly leads = signal<LeadItem[]>([
    {
      id: 'lead-01',
      company: 'HP España',
      projectName: 'Optimización logística inteligente',
      status: 'En negociación',
      priority: 'Alta',
      kpiFocus: ['Reducción de costes 15%', 'Tiempos de entrega 2h'],
      summary: 'Necesitan optimizar rutas last-mile con modelos predictivos y generar reportes automáticos.',
      lastActivity: 'Hace 1h',
      conversation: [
        {
          author: 'cliente',
          message: '¿Podéis integrar vuestra solución con nuestro TMS existente?',
          timestamp: '10:12'
        },
        {
          author: 'proveedor',
          message: 'Sí, tenemos conectores listos para SAP TM y Manhattan. Podemos compartir documentación.',
          timestamp: '10:18'
        }
      ]
    },
    {
      id: 'lead-02',
      company: 'Grupo Índico',
      projectName: 'Forecast de demanda con IA',
      status: 'Contactado',
      priority: 'Media',
      kpiFocus: ['Precisión forecast 92%', 'SLA 99.5%'],
      summary: 'Interesados en LangGraph para orquestar agentes que actualicen pronósticos en tiempo real.',
      lastActivity: 'Ayer',
      conversation: [
        {
          author: 'proveedor',
          message: 'Adjunto casos similares en retail y manufactura con métricas comparables.',
          timestamp: '16:20'
        }
      ]
    },
    {
      id: 'lead-03',
      company: 'InnoFlow',
      projectName: 'Chatbot B2B para soporte',
      status: 'Nuevo',
      priority: 'Alta',
      kpiFocus: ['NPS +20pts', 'Reducción tickets 40%'],
      summary: 'Buscan chatbot experto con Groq para respuestas en menos de 0.5s y compliance bancario.',
      lastActivity: 'Hace 10 min',
      conversation: []
    }
  ]);

  readonly leadStatuses: Array<LeadItem['status'] | 'Todos'> = [
    'Todos',
    'Nuevo',
    'Contactado',
    'En negociación',
    'Cerrado'
  ];

  readonly selectedLeadId = signal(this.leads()[0]?.id ?? null);

  readonly filteredLeads = computed(() => {
    const search = this.filters.controls.search.value.toLowerCase();
    const status = this.filters.controls.status.value;
    return this.leads().filter((lead) => {
      const matchesStatus = status === 'Todos' || lead.status === status;
      const matchesSearch =
        lead.company.toLowerCase().includes(search) ||
        lead.projectName.toLowerCase().includes(search);
      return matchesStatus && matchesSearch;
    });
  });

  get selectedLead(): LeadItem | null {
    return this.leads().find((lead) => lead.id === this.selectedLeadId()) ?? null;
  }

  selectLead(leadId: string): void {
    this.selectedLeadId.set(leadId);
  }

  markAs(status: LeadItem['status']): void {
    if (!this.selectedLeadId()) {
      return;
    }
    this.leads.update((items) =>
      items.map((lead) =>
        lead.id === this.selectedLeadId()
          ? {
              ...lead,
              status
            }
          : lead
      )
    );
  }
}
