import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatTableModule } from '@angular/material/table';
import { MatDividerModule } from '@angular/material/divider';

interface Plan {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

interface Invoice {
  id: string;
  issuedAt: string;
  amount: string;
  status: 'Pagada' | 'Pendiente';
  downloadUrl: string;
}

@Component({
  selector: 'app-provider-subscription',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatTableModule,
    MatDividerModule
  ],
  templateUrl: './subscription.component.html',
  styleUrl: './subscription.component.scss'
})
export class SubscriptionComponent {
  readonly currentPlan = {
    name: 'Plan Premium',
    nextBilling: '12/12/2025',
    price: '149 € / mes',
    benefits: ['Casos de uso ilimitados', 'Matching prioritario', 'Evaluaciones avanzadas']
  };

  readonly availablePlans: Plan[] = [
    {
      id: 'basic',
      name: 'Plan Basic',
      price: '99 € / mes',
      description: 'Ideal para proveedores que inician su presencia en la plataforma.',
      features: ['3 casos de uso activos', 'Visibilidad estándar', 'Acceso al CRM básico']
    },
    {
      id: 'premium',
      name: 'Plan Premium',
      price: '149 € / mes',
      description: 'Mayor visibilidad, evaluaciones automáticas y leads priorizados.',
      features: [
        'Casos de uso ilimitados',
        'Matching IA prioritario',
        'Reportes semanales',
        'Coaching de propuestas'
      ],
      recommended: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Consultar',
      description: 'Para equipos multinacionales con necesidades avanzadas.',
      features: [
        'Integración API y SSO',
        'Account manager dedicado',
        'Evaluaciones personalizadas',
        'Reportes financieros a medida'
      ]
    }
  ];

  readonly invoices: Invoice[] = [
    {
      id: 'F-2025-001',
      issuedAt: '01/10/2025',
      amount: '149 €',
      status: 'Pagada',
      downloadUrl: '#'
    },
    {
      id: 'F-2025-002',
      issuedAt: '01/11/2025',
      amount: '149 €',
      status: 'Pagada',
      downloadUrl: '#'
    }
  ];

  readonly paymentMethods = [
    { brand: 'Visa', last4: '9043', exp: '08/28', primary: true },
    { brand: 'Transferencia SEPA', last4: '-', exp: '-', primary: false }
  ];
}
