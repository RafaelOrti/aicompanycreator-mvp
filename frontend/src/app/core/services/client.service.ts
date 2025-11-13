import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface ClientDashboard {
  quickPrompts: string[];
  recommendedCases: any[];
  featuredProviders: any[];
}

export interface ChatbotRequest {
  query: string;
  conversation_history?: Array<{ role: string; content: string }>;
  filters?: Record<string, any>;
}

export interface ChatbotResponse {
  response: string;
  matched_use_cases: any[];
  suggested_filters: Record<string, any>;
}

export interface SearchFilters {
  query?: string;
  industry?: string;
  technologies?: string[];
  limit?: number;
  offset?: number;
}

export interface SearchResults {
  results: any[];
  total: number;
  offset: number;
  limit: number;
}

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  private api = inject(ApiService);

  getDashboard(): Observable<ClientDashboard> {
    return this.api.get<ClientDashboard>('clients/dashboard');
  }

  queryChatbot(request: ChatbotRequest): Observable<ChatbotResponse> {
    return this.api.post<ChatbotResponse>('clients/chatbot', request);
  }

  searchUseCases(filters: SearchFilters): Observable<SearchResults> {
    const params: any = {};
    if (filters.query) params.query = filters.query;
    if (filters.industry) params.industry = filters.industry;
    if (filters.technologies) params.technologies = filters.technologies.join(',');
    if (filters.limit) params.limit = filters.limit;
    if (filters.offset) params.offset = filters.offset;
    
    return this.api.get<SearchResults>('clients/search', params);
  }

  getUseCaseDetail(id: string): Observable<any> {
    return this.api.get(`clients/use-cases/${id}`);
  }

  getProjects(clientId: string): Observable<any[]> {
    return this.api.get<any[]>('clients/projects', { clientId });
  }

  createLead(clientId: string, data: {
    providerId: string;
    useCaseId?: string;
    message?: string;
    clientNeeds?: string;
    matchScore?: number;
  }): Observable<any> {
    return this.api.post('clients/leads', data, { clientId });
  }
}



