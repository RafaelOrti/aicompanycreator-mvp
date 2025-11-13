import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatChipsModule } from '@angular/material/chips';

interface Client {
  name: string;
  company: string;
  contact: string;
  status: boolean;
}

interface Provider {
  name: string;
  company: string;
  focus: string;
  plan: string;
  status: boolean;
}

interface AdminUser {
  name: string;
  role: string;
  lastLogin: string;
  active: boolean;
}

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatSlideToggleModule,
    MatChipsModule
  ],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent {
  readonly clients: Client[] = [
    { name: 'Ana García', company: 'HP España', contact: 'ana@hp.com', status: true },
    { name: 'Javier López', company: 'Grupo Índico', contact: 'javier@indico.com', status: true },
    { name: 'Marta Fernández', company: 'Telefónica', contact: 'marta@telefonica.com', status: false }
  ];

  readonly providers: Provider[] = [
    { name: 'Laura Pineda', company: 'LogicAI', focus: 'Forecast y MLOps', plan: 'Premium', status: true },
    { name: 'Carlos Ortega', company: 'OptFlow', focus: 'Optimización logística', plan: 'Enterprise', status: true },
    { name: 'Gabriela Núñez', company: 'GroqFlow', focus: 'Chatbots generativos', plan: 'Basic', status: false }
  ];

  readonly admins: AdminUser[] = [
    { name: 'Sofía Rivas', role: 'Super Admin', lastLogin: 'Hoy 09:15', active: true },
    { name: 'Pablo Díaz', role: 'Operaciones', lastLogin: 'Ayer 18:42', active: true },
    { name: 'Raquel Soto', role: 'Finanzas', lastLogin: 'Hace 3 días', active: false }
  ];
}
