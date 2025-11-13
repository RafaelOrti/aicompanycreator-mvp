import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface ProviderDashboardSummary {
  profileViews: number;
  searchAppearances: number;
  publishedUseCases: number;
  leadsThisMonth: number;
}

export interface UseCase {
  id: string;
  title: string;
  description: string;
  industry?: string;
  problem?: string;
  solution?: string;
  results?: string;
  technologies: string[];
  metrics: Record<string, any>;
  images?: string[];
  status: string;
}

export interface Lead {
  id: string;
  useCaseTitle: string;
  providerName: string;
  status: string;
  matchScore?: number;
  createdAt: Date;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProviderService {
  private api = inject(ApiService);

  getDashboard(providerId: string): Observable<ProviderDashboardSummary> {
    return this.api.get<ProviderDashboardSummary>('providers/dashboard', { providerId });
  }

  getProfile(providerId: string): Observable<any> {
    return this.api.get('providers/profile', { providerId });
  }

  updateProfile(providerId: string, data: any): Observable<any> {
    return this.api.patch('providers/profile', data, { providerId });
  }

  getUseCases(providerId: string): Observable<UseCase[]> {
    return this.api.get<UseCase[]>('providers/use-cases', { providerId });
  }

  createUseCase(providerId: string, data: Partial<UseCase>): Observable<UseCase> {
    return this.api.post<UseCase>('providers/use-cases', data, { providerId });
  }

  updateUseCase(providerId: string, id: string, data: Partial<UseCase>): Observable<UseCase> {
    return this.api.patch<UseCase>(`providers/use-cases/${id}`, data, { providerId });
  }

  getLeads(providerId: string): Observable<Lead[]> {
    return this.api.get<Lead[]>('providers/leads', { providerId });
  }

  updateLeadStatus(providerId: string, leadId: string, status: string): Observable<Lead> {
    return this.api.patch<Lead>(`providers/leads/${leadId}/status`, { status }, { providerId });
  }

  getSubscription(providerId: string): Observable<any> {
    return this.api.get('providers/subscription', { providerId });
  }
}



