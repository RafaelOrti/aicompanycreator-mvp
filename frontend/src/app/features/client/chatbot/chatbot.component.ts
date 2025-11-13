import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';

interface ChatMessage {
  author: 'user' | 'assistant';
  content: string;
  timestamp: string;
  recommendations?: Array<{
    title: string;
    provider: string;
    match: number;
  }>;
}

@Component({
  selector: 'app-client-chatbot',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDividerModule,
    MatListModule
  ],
  templateUrl: './chatbot.component.html',
  styleUrl: './chatbot.component.scss'
})
export class ChatbotComponent {
  private readonly fb = new FormBuilder();

  readonly suggestions = [
    'Necesito reducir el tiempo de picking un 20%',
    'Quiero automatizar la clasificación de incidencias',
    'Busco IA para prever roturas de stock',
    '¿Qué proveedores manejan Groq y LangGraph?'
  ];

  readonly searchForm = this.fb.nonNullable.group({
    query: ['']
  });

  readonly filters = signal<{ industry?: string; employees?: string; goal?: string }>({});

  readonly results = computed(() => {
    const activeFilters = this.filters();
    return this.useCases.filter((item) => {
      const industryMatch = !activeFilters.industry || item.industry === activeFilters.industry;
      const employeesMatch = !activeFilters.employees || item.companySize === activeFilters.employees;
      const goalMatch = !activeFilters.goal || item.goalTags.includes(activeFilters.goal);
      return industryMatch && employeesMatch && goalMatch;
    });
  });

  readonly analysis = signal<string>(
    'Describe tu reto y te propondré filtros automáticos (sector, tamaño de empresa, KPI objetivo) para que compares casos reales.'
  );

  readonly conversation = signal<ChatMessage[]>([
    {
      author: 'assistant',
      content:
        'Hola, soy tu asesor inteligente. Cuéntame el reto que quieres resolver y busco casos similares con resultados comprobados.',
      timestamp: '09:00'
    },
    {
      author: 'user',
      content:
        'Necesitamos optimizar la logística de última milla y saber qué tecnologías han funcionado en retail.',
      timestamp: '09:01'
    },
    {
      author: 'assistant',
      content:
        'Excelente, revisaré casos con foco en logística last mile y métricas de reducción de tiempos.',
      timestamp: '09:01',
      recommendations: [
        { title: 'Rutas dinámicas con IA generativa', provider: 'OptFlow', match: 92 },
        { title: 'Forecast predictivo multi-ciudad', provider: 'LogicAI', match: 88 }
      ]
    }
  ]);

  readonly useCases = [
    {
      id: 'case-dynamic-routing',
      title: 'Optimización de rutas en última milla',
      provider: 'OptFlow',
      match: 94,
      industry: 'Logística',
      companySize: '+500 empleados',
      goalTags: ['Reducir tiempos de entrega', 'Optimizar rutas'],
      kpis: ['-18% tiempos de entrega', 'ROI 5.6x'],
      summary: 'LangGraph + Groq recalculando rutas last-mile con monitoreo en tiempo real.'
    },
    {
      id: 'case-forecast-retail',
      title: 'Forecast colaborativo omnicanal',
      provider: 'LogicAI',
      match: 89,
      industry: 'Retail',
      companySize: '100-500 empleados',
      goalTags: ['Reducir inventario', 'Mejorar precisión'],
      kpis: ['+22% precisión', '-16% inventario inmovilizado'],
      summary: 'Modelos explicables y agentes evaluadores para anticipar roturas de stock.'
    },
    {
      id: 'case-clinical-insights',
      title: 'Clasificador de diagnósticos médicos',
      provider: 'MedAI Labs',
      match: 87,
      industry: 'Salud',
      companySize: '+1000 empleados',
      goalTags: ['Automatizar soporte clínico', 'Cumplir compliance'],
      kpis: ['95% precisión diagnóstica', 'Reducción 30% tiempo de revisión'],
      summary: 'IA responsable para hospitales de gran volumen con auditorías automáticas.'
    },
    {
      id: 'case-compliance-payments',
      title: 'Monitor de compliance financiero',
      provider: 'GroqFlow',
      match: 83,
      industry: 'Finanzas',
      companySize: '50-100 empleados',
      goalTags: ['Cumplir compliance', 'Reducir fraude'],
      kpis: ['-41% tickets manuales', '+24 pts CSAT'],
      summary: 'Agentes LangGraph que escalan a humanos con SLA 99.5%.'
    }
  ];

  trackByTimestamp(_index: number, message: ChatMessage): string {
    return message.timestamp;
  }

  runSearch(query?: string): void {
    const text = query ?? this.searchForm.controls.query.value.trim();
    if (!text) {
      return;
    }

    this.conversation.update((history) => [
      ...history,
      {
        author: 'user',
        content: text,
        timestamp: new Date().toLocaleTimeString()
      }
    ]);

    const detectedFilters = this.extractFilters(text.toLowerCase());
    this.filters.set(detectedFilters);
    const matched = this.results();

    this.analysis.set(
      `He detectado un enfoque en ${
        detectedFilters.industry ?? 'industria general'
      } para compañías ${detectedFilters.employees ?? 'de cualquier tamaño'} con objetivo ${
        detectedFilters.goal ?? 'general'
      }. Encontré ${matched.length} casos relevantes.`
    );

    this.conversation.update((history) => [
      ...history,
      {
        author: 'assistant',
        content: this.analysis(),
        timestamp: new Date().toLocaleTimeString(),
        recommendations: matched.slice(0, 3).map((item) => ({
          title: item.title,
          provider: item.provider,
          match: item.match
        }))
      }
    ]);

    this.searchForm.reset();
  }

  clearFilters(): void {
    this.filters.set({});
  }

  private extractFilters(text: string) {
    const filters: { industry?: string; employees?: string; goal?: string } = {};

    if (text.includes('medicina') || text.includes('salud')) {
      filters.industry = 'Salud';
    } else if (text.includes('retail') || text.includes('tienda')) {
      filters.industry = 'Retail';
    } else if (text.includes('logística') || text.includes('transporte')) {
      filters.industry = 'Logística';
    } else if (text.includes('finanzas') || text.includes('banca')) {
      filters.industry = 'Finanzas';
    }

    if (text.includes('más de 1000') || text.includes('grande') || text.includes('corporación')) {
      filters.employees = '+1000 empleados';
    } else if (text.includes('más de 100') || text.includes('medio')) {
      filters.employees = '100-500 empleados';
    } else if (text.includes('startup') || text.includes('pequeña')) {
      filters.employees = '50-100 empleados';
    }

    if (text.includes('compliance') || text.includes('regulatorio')) {
      filters.goal = 'Cumplir compliance';
    } else if (text.includes('tiempo') || text.includes('entrega')) {
      filters.goal = 'Reducir tiempos de entrega';
    } else if (text.includes('precisión') || text.includes('forecast')) {
      filters.goal = 'Mejorar precisión';
    } else if (text.includes('automatizar')) {
      filters.goal = 'Automatizar soporte clínico';
    }

    return filters;
  }
}
