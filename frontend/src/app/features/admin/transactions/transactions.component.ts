import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';

interface Transaction {
  id: string;
  provider: string;
  plan: string;
  amount: string;
  date: string;
  status: 'Pagado' | 'Pendiente' | 'Fallido';
}

interface PlanEntry {
  title: string;
  summary: string;
  icon: string;
}

@Component({
  selector: 'app-admin-transactions',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDividerModule
  ],
  templateUrl: './transactions.component.html',
  styleUrl: './transactions.component.scss'
})
export class TransactionsComponent {
  readonly plans: PlanEntry[] = [
    { title: 'Basic', summary: 'Plan base · 3 casos de uso · CRM básico', icon: 'layers' },
    { title: 'Premium', summary: 'Casos ilimitados · Matching prioritario', icon: 'auto_awesome' },
    { title: 'Enterprise', summary: 'Integraciones API · Account manager', icon: 'stars' }
  ];

  readonly transactions: Transaction[] = [
    { id: 'TX-00541', provider: 'LogicAI', plan: 'Premium', amount: '149 €', date: '02/11/2025', status: 'Pagado' },
    { id: 'TX-00542', provider: 'OptFlow', plan: 'Enterprise', amount: '499 €', date: '01/11/2025', status: 'Pagado' },
    { id: 'TX-00543', provider: 'GroqFlow', plan: 'Basic', amount: '99 €', date: '30/10/2025', status: 'Pendiente' },
    { id: 'TX-00544', provider: 'InnoTech', plan: 'Premium', amount: '149 €', date: '30/10/2025', status: 'Fallido' }
  ];
}
