import { Injectable } from '@nestjs/common';

export interface PlatformKpi {
  label: string;
  value: number;
  icon: string;
  trend: string;
}

export interface PlanSummary {
  plan: string;
  active: number;
  churn: string;
  monthlyGrowth: string;
}

export interface ActivityLog {
  event: string;
  description: string;
  time: string;
}

export interface AdminDashboardData {
  kpis: PlatformKpi[];
  planSummary: PlanSummary[];
  recentActivity: ActivityLog[];
}

export interface ClientRow {
  name: string;
  company: string;
  contact: string;
  status: boolean;
}

export interface ProviderRow {
  name: string;
  company: string;
  focus: string;
  plan: string;
  status: boolean;
}

export interface AdminRow {
  name: string;
  role: string;
  lastLogin: string;
  active: boolean;
}

export interface UsersPayload {
  clients: ClientRow[];
  providers: ProviderRow[];
  admins: AdminRow[];
}

export interface TransactionRow {
  id: string;
  provider: string;
  plan: string;
  amount: string;
  date: string;
  status: 'Pagado' | 'Pendiente' | 'Fallido';
}

export interface PlanInfo {
  title: string;
  summary: string;
  icon: string;
}

export interface TransactionsOverview {
  plans: PlanInfo[];
  summary: Array<{ title: string; value: string; note: string }>;
  transactions: TransactionRow[];
}

export interface ChatbotSettings {
  model: string;
  fallbackProvider: string;
  mode: string;
  streaming: boolean;
  guardrails: boolean;
  prompts: string[];
}

export interface NotificationSettings {
  welcomeEmail: boolean;
  paymentConfirmation: boolean;
  leadDigest: boolean;
  systemAlerts: boolean;
}

@Injectable()
export class AdminService {
  private readonly dashboard: AdminDashboardData = {
    kpis: [
      { label: 'Clientes totales', value: 224, icon: 'group', trend: '+18%' },
      { label: 'Proveedores activos', value: 124, icon: 'business', trend: '+9%' },
      { label: 'MRR (€/mes)', value: 15250, icon: 'trending_up', trend: '+12%' },
      { label: 'Leads generados', value: 312, icon: 'support_agent', trend: '+6%' }
    ],
    planSummary: [
      { plan: 'Basic', active: 58, churn: '2.5%', monthlyGrowth: '8%' },
      { plan: 'Premium', active: 46, churn: '1.2%', monthlyGrowth: '11%' },
      { plan: 'Enterprise', active: 20, churn: '0%', monthlyGrowth: '18%' }
    ],
    recentActivity: [
      { event: 'Nuevo proveedor', description: 'OptFlow completó onboarding', time: 'Hace 1h' },
      { event: 'Caso de uso', description: 'LogicAI solicitó revisión legal', time: 'Hace 3h' },
      { event: 'Pago', description: 'Suscripción renovada: GroqFlow', time: 'Ayer' }
    ]
  };

  private readonly users: UsersPayload = {
    clients: [
      { name: 'Ana García', company: 'HP España', contact: 'ana@hp.com', status: true },
      { name: 'Javier López', company: 'Grupo Índico', contact: 'javier@indico.com', status: true },
      { name: 'Marta Fernández', company: 'Telefónica', contact: 'marta@telefonica.com', status: false }
    ],
    providers: [
      { name: 'Laura Pineda', company: 'LogicAI', focus: 'Forecast y MLOps', plan: 'Premium', status: true },
      { name: 'Carlos Ortega', company: 'OptFlow', focus: 'Optimización logística', plan: 'Enterprise', status: true },
      { name: 'Gabriela Núñez', company: 'GroqFlow', focus: 'Chatbots generativos', plan: 'Basic', status: false }
    ],
    admins: [
      { name: 'Sofía Rivas', role: 'Super Admin', lastLogin: 'Hoy 09:15', active: true },
      { name: 'Pablo Díaz', role: 'Operaciones', lastLogin: 'Ayer 18:42', active: true },
      { name: 'Raquel Soto', role: 'Finanzas', lastLogin: 'Hace 3 días', active: false }
    ]
  };

  private readonly transactions: TransactionsOverview = {
    plans: [
      { title: 'Basic', summary: 'Plan base · 3 casos de uso · CRM básico', icon: 'layers' },
      { title: 'Premium', summary: 'Casos ilimitados · Matching prioritario', icon: 'auto_awesome' },
      { title: 'Enterprise', summary: 'Integraciones API · Account manager', icon: 'stars' }
    ],
    summary: [
      { title: 'MRR actual', value: '15.250 €', note: '+12% vs mes anterior' },
      { title: 'Pagos pendientes', value: '1.248 €', note: '5 proveedores' },
      { title: 'Reembolsos', value: '95 €', note: 'Últimos 30 días' }
    ],
    transactions: [
      { id: 'TX-00541', provider: 'LogicAI', plan: 'Premium', amount: '149 €', date: '02/11/2025', status: 'Pagado' },
      { id: 'TX-00542', provider: 'OptFlow', plan: 'Enterprise', amount: '499 €', date: '01/11/2025', status: 'Pagado' },
      { id: 'TX-00543', provider: 'GroqFlow', plan: 'Basic', amount: '99 €', date: '30/10/2025', status: 'Pendiente' },
      { id: 'TX-00544', provider: 'InnoTech', plan: 'Premium', amount: '149 €', date: '30/10/2025', status: 'Fallido' }
    ]
  };

  private readonly chatbotSettings: ChatbotSettings = {
    model: 'LogicGPT',
    fallbackProvider: 'OpenAI',
    mode: 'Conversacional',
    streaming: true,
    guardrails: true,
    prompts: [
      'Describe tu reto logístico y duración objetivo',
      'Indica el presupuesto aproximado y métricas clave',
      '¿En qué países necesitas implementación?'
    ]
  };

  private readonly notifications: NotificationSettings = {
    welcomeEmail: true,
    paymentConfirmation: true,
    leadDigest: true,
    systemAlerts: false
  };

  getDashboard(): AdminDashboardData {
    return this.dashboard;
  }

  getUsers(): UsersPayload {
    return this.users;
  }

  getTransactions(): TransactionsOverview {
    return this.transactions;
  }

  getChatbotSettings(): ChatbotSettings {
    return this.chatbotSettings;
  }

  getNotificationSettings(): NotificationSettings {
    return this.notifications;
  }
}
