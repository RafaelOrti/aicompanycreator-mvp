export type UserRole = 'provider' | 'client' | 'admin';

export interface RoleNavigation {
  readonly role: UserRole;
  readonly label: string;
  readonly icon: string;
  readonly description: string;
  readonly items: ReadonlyArray<{ label: string; route: string; description?: string }>;
}

export const ROLE_NAVIGATION: ReadonlyArray<RoleNavigation> = [
  {
    role: 'provider',
    label: 'Proveedor',
    icon: 'business_center',
    description: 'Gestiona oportunidades, suscripciones y tu perfil como proveedor.',
    items: [
      { label: 'Dashboard', route: '/provider/dashboard' },
      { label: 'Perfil', route: '/provider/profile' },
      { label: 'Casos de uso', route: '/provider/use-cases' },
      { label: 'Leads', route: '/provider/leads' },
      { label: 'Suscripción', route: '/provider/subscription' }
    ]
  },
  {
    role: 'client',
    label: 'Cliente',
    icon: 'account_circle',
    description: 'Explora soluciones, conversa con el asistente y sigue tus proyectos.',
    items: [
      { label: 'Dashboard', route: '/client/dashboard' },
      { label: 'Chatbot', route: '/client/chatbot' },
      { label: 'Resultados', route: '/client/results' },
      { label: 'Detalle caso', route: '/client/use-cases/1' },
      { label: 'Búsqueda manual', route: '/client/search' },
      { label: 'Proyectos', route: '/client/projects' }
    ]
  },
  {
    role: 'admin',
    label: 'Admin',
    icon: 'verified_user',
    description: 'Controla usuarios internos, métricas de negocio y configuraciones.',
    items: [
      { label: 'Dashboard', route: '/admin/dashboard' },
      { label: 'Usuarios', route: '/admin/users' },
      { label: 'Transacciones', route: '/admin/transactions' },
      { label: 'Configuración', route: '/admin/settings' }
    ]
  }
];



