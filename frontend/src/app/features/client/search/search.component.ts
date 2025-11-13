import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDividerModule } from '@angular/material/divider';

interface SearchResult {
  id: string;
  title: string;
  provider: string;
  industry: string;
  technologies: string[];
  kpis: string[];
  lastUpdated: string;
}

@Component({
  selector: 'app-client-search',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatCheckboxModule,
    MatDividerModule
  ],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})
export class SearchComponent {
  private readonly fb = new FormBuilder();

  readonly filters = this.fb.group({
    industries: this.fb.nonNullable.group({
      logistica: true,
      retail: true,
      fintech: false,
      manufactura: false
    }),
    technologies: this.fb.nonNullable.group({
      langchain: true,
      langgraph: true,
      groq: true,
      tensorflow: false,
      vertex: false
    }),
    capabilities: this.fb.nonNullable.group({
      generativa: true,
      predictiva: true,
      vision: false,
      nlp: false
    }),
    teamExperience: this.fb.nonNullable.group({
      senior: true,
      multiPais: true,
      compliance: true
    })
  });

  readonly results: SearchResult[] = [
    {
      id: 'res-01',
      title: 'Optimización de inventario en retail omnicanal',
      provider: 'LogicAI',
      industry: 'Retail',
      technologies: ['LangChain', 'Snowflake', 'dbt'],
      kpis: ['-18% quiebres de stock', 'Ahorro 900k€/año'],
      lastUpdated: 'Hace 2 semanas'
    },
    {
      id: 'res-02',
      title: 'Asignación dinámica de rutas para logística urbana',
      provider: 'OptFlow',
      industry: 'Logística',
      technologies: ['LangGraph', 'Groq', 'Neo4j'],
      kpis: ['-22% tiempos de entrega', 'SLA 99.3%'],
      lastUpdated: 'Hace 5 días'
    },
    {
      id: 'res-03',
      title: 'Chatbot experto en soporte B2B',
      provider: 'GroqFlow',
      industry: 'Tecnología',
      technologies: ['LangGraph', 'Pinecone', 'Groq'],
      kpis: ['Tickets -38%', 'CSAT +24pts'],
      lastUpdated: 'Hace 1 semana'
    }
  ];
}
