import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormArray,
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-provider-use-cases',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatExpansionModule,
    MatChipsModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDividerModule
  ],
  templateUrl: './use-cases.component.html',
  styleUrl: './use-cases.component.scss'
})
export class UseCasesComponent {
  private readonly fb = inject(FormBuilder);

  readonly industries = ['Logística', 'Retail', 'Manufactura', 'Fintech', 'Energía'];
  readonly technologies = [
    'Python',
    'TensorFlow',
    'LangChain',
    'LangGraph',
    'Groq SDK',
    'AWS SageMaker',
    'DBT',
    'Snowflake'
  ];

  readonly useCases = [
    {
      title: 'Optimización de la cadena de suministro',
      problem: 'Reducir tiempos de entrega en un 20% en 12 países.',
      solution:
        'Implementación de gemelos digitales y modelos predictivos con LangGraph coordinando decisiones en tiempo real.',
      results: [
        { label: 'Reducción de costes', value: '15%' },
        { label: 'Precisión de forecast', value: '94%' },
        { label: 'ROI esperado', value: '5.6x' }
      ],
      industry: 'Logística',
      stack: ['LangChain', 'Groq', 'Vertex AI', 'BigQuery']
    },
    {
      title: 'Chatbot experto en seguros corporativos',
      problem: 'Escalar la atención a clientes B2B sin perder precisión.',
      solution:
        'Orquestación de agentes con LangGraph y evaluaciones automáticas para garantizar respuestas alineadas.',
      results: [
        { label: 'Resolución en primer contacto', value: '87%' },
        { label: 'Reducción de tickets humanos', value: '42%' },
        { label: 'Satisfacción NPS', value: '+26 pts' }
      ],
      industry: 'Servicios financieros',
      stack: ['LangChain', 'Groq', 'Pinecone', 'Azure OpenAI']
    }
  ];

  readonly caseForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(10)]],
    problem: ['', [Validators.required, Validators.minLength(20)]],
    solution: ['', [Validators.required, Validators.minLength(40)]],
    industry: ['', Validators.required],
    technologies: [[] as string[], Validators.required],
    kpis: this.fb.array([
      this.fb.nonNullable.group({
        label: ['', Validators.required],
        value: ['', Validators.required]
      })
    ])
  });

  get kpis(): FormArray {
    return this.caseForm.controls.kpis as FormArray;
  }

  addKpi(): void {
    this.kpis.push(
      this.fb.nonNullable.group({
        label: ['', Validators.required],
        value: ['', Validators.required]
      })
    );
  }

  removeKpi(index: number): void {
    if (this.kpis.length > 1) {
      this.kpis.removeAt(index);
    }
  }

  saveUseCase(): void {
    if (this.caseForm.invalid) {
      this.caseForm.markAllAsTouched();
      return;
    }

    console.info('Nuevo caso de uso', this.caseForm.getRawValue());
    this.caseForm.reset();
    this.kpis.clear();
    this.addKpi();
  }
}
