import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-provider-profile',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatChipsModule,
    MatIconModule,
    MatDividerModule,
    MatListModule
  ],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  readonly profile = {
    companyName: 'LogicAI',
    elevatorPitch:
      'Especialistas en optimización logística mediante modelos predictivos y generativos de IA.',
    website: 'https://logicai.io',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    description:
      'Ayudamos a empresas de logística y retail a tomar decisiones basadas en datos con modelos de IA explicables y seguros.'
  };

  readonly valueProposition = [
    'Arquitecturas de IA híbridas (predictivo + generativo)',
    'Implementación en 8 semanas con metodología ágil y segura',
    'Cumplimiento normativo y trazabilidad completa del modelo'
  ];

  readonly competencies = [
    'Procesamiento de Lenguaje Natural',
    'Visión por Computador',
    'Modelos Predictivos',
    'IA Generativa',
    'MLOps',
    'Evaluaciones responsables'
  ];

  readonly team = [
    {
      name: 'Elena Pineda',
      role: 'CEO & Cofundadora',
      experience: '10 años liderando productos de IA en logística'
    },
    {
      name: 'Javier Ortiz',
      role: 'CTO',
      experience: 'Arquitecto de soluciones AI para retail y transporte'
    },
    {
      name: 'Laura Méndez',
      role: 'Lead Data Scientist',
      experience: 'Especialista en LLMs y optimización combinatoria'
    }
  ];

  readonly stack = [
    'Python',
    'LangChain',
    'LangGraph',
    'Groq LPU',
    'TensorFlow',
    'Vertex AI',
    'Neo4j',
    'Snowflake'
  ];

  readonly clients = [
    { name: 'Grupo Índico', testimonial: 'Reducimos un 18% los tiempos de entrega.' },
    { name: 'HP España', testimonial: 'Automatizamos el forecast con un 93% de precisión.' },
    { name: 'InnoTech', testimonial: 'Implementación multi-país con compliance garantizado.' }
  ];
}
