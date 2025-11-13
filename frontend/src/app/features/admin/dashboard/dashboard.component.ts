import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatTableModule } from '@angular/material/table';

interface ActivityItem {
  event: string;
  description: string;
  time: string;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, MatChipsModule, MatTableModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  readonly kpis = [
    { label: 'Clientes totales', value: 224, icon: 'group', trend: '+18%' },
    { label: 'Proveedores activos', value: 124, icon: 'business', trend: '+9%' },
    { label: 'MRR (€/mes)', value: 15250, icon: 'trending_up', trend: '+12%' },
    { label: 'Leads generados', value: 312, icon: 'support_agent', trend: '+6%' }
  ];

  readonly planSummary = [
    { plan: 'Basic', active: 58, churn: '2.5%', monthlyGrowth: '8%' },
    { plan: 'Premium', active: 46, churn: '1.2%', monthlyGrowth: '11%' },
    { plan: 'Enterprise', active: 20, churn: '0%', monthlyGrowth: '18%' }
  ];

  readonly recentActivity: ActivityItem[] = [
    { event: 'Nuevo proveedor', description: 'OptFlow completó onboarding', time: 'Hace 1h' },
    { event: 'Caso de uso', description: 'LogicAI solicitó revisión legal', time: 'Hace 3h' },
    { event: 'Pago', description: 'Suscripción renovada: GroqFlow', time: 'Ayer' }
  ];
}
