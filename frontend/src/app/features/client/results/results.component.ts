import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatSliderModule } from '@angular/material/slider';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressBarModule } from '@angular/material/progress-bar';

interface ResultItem {
  id: string;
  title: string;
  provider: string;
  description: string;
  match: number;
  industry: string;
  technologies: string[];
  kpis: string[];
}

@Component({
  selector: 'app-client-results',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatExpansionModule,
    MatFormFieldModule,
    MatSelectModule,
    MatSliderModule,
    MatDividerModule,
    MatProgressBarModule
  ],
  templateUrl: './results.component.html',
  styleUrl: './results.component.scss'
})
export class ResultsComponent {
  private readonly fb = new FormBuilder();

  readonly filters = this.fb.nonNullable.group({
    industry: [[] as string[]],
    technology: [[] as string[]],
    region: [[] as string[]],
    minMatch: [70]
  });

  readonly industries = [
    'Logística',
    'Retail',
    'Finanzas',
    'Manufactura',
    'E-commerce',
    'Energía'
  ];

  readonly technologies = [
    'LangChain',
    'LangGraph',
    'Groq',
    'TensorFlow',
    'Vertex AI',
    'AWS SageMaker'
  ];

  readonly regions = ['España', 'Latam', 'Europa', 'Estados Unidos'];

  readonly results: ResultItem[] = [
    {
      id: 'case-01',
      title: 'Optimización de rutas en última milla para retail',
      provider: 'OptFlow',
      description:
        'Algoritmos generativos y predictivos coordinados con LangGraph para asignar rutas dinámicas en 12 ciudades.',
      match: 94,
      industry: 'Logística',
      technologies: ['LangGraph', 'Groq', 'Neo4j'],
      kpis: ['-18% tiempos de entrega', 'ROI 5.6x', 'SLA 99.2%']
    },
    {
      id: 'case-02',
      title: 'Forecast colaborativo de demanda omnicanal',
      provider: 'LogicAI',
      description:
        'Red neuronal explicable combinada con agentes evaluadores para anticipar roturas de stock.',
      match: 89,
      industry: 'Retail',
      technologies: ['LangChain', 'Snowflake', 'Vertex AI'],
      kpis: ['+22% precisión', 'Inventario -16%', 'Ahorro 1.2M€']
    },
    {
      id: 'case-03',
      title: 'Chatbot experto B2B para soporte técnico',
      provider: 'GroqFlow',
      description:
        'Respuesta en <500ms con Groq LPU, evaluaciones automáticas y workflows LangGraph para escalado a humanos.',
      match: 85,
      industry: 'Tecnología',
      technologies: ['LangGraph', 'Groq', 'Pinecone'],
      kpis: ['Tickets -41%', 'Satisfacción +26pts', '21 días de implementación']
    }
  ];
}
