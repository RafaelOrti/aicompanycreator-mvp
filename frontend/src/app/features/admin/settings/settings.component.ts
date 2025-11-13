import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-admin-settings',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatSlideToggleModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatChipsModule,
    MatDividerModule,
    MatIconModule
  ],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss'
})
export class SettingsComponent {
  private readonly fb = new FormBuilder();

  readonly chatbotForm = this.fb.group({
    model: ['LogicGPT'],
    streaming: [true],
    mode: ['Conversacional'],
    fallbackProvider: ['OpenAI'],
    guardrails: [true]
  });

  readonly notificationsForm = this.fb.group({
    welcomeEmail: [true],
    paymentConfirmation: [true],
    leadDigest: [true],
    systemAlerts: [false]
  });

  readonly prompts = [
    'Describe tu reto logístico y duración objetivo',
    'Indica el presupuesto aproximado y métricas clave',
    '¿En qué países necesitas implementación?'
  ];
}
