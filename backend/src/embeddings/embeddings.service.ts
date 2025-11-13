import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

export interface EmbeddingResponse {
  embedding: number[];
  dimension: number;
}

export interface ChatbotQueryRequest {
  query: string;
  conversation_history?: Array<{ role: string; content: string }>;
  filters?: Record<string, any>;
}

export interface UseCaseMatch {
  id: string;
  title: string;
  description: string;
  industry: string;
  technologies: string[];
  match_score: number;
  provider_name: string;
}

export interface ChatbotResponse {
  response: string;
  matched_use_cases: UseCaseMatch[];
  suggested_filters: Record<string, any>;
}

@Injectable()
export class EmbeddingsService {
  private pythonServiceUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.pythonServiceUrl = this.configService.get('PYTHON_SERVICE_URL') || 'http://python-service:8000';
  }

  async generateEmbedding(text: string): Promise<EmbeddingResponse> {
    try {
      const response = await firstValueFrom(
        this.httpService.post<EmbeddingResponse>(`${this.pythonServiceUrl}/embeddings/generate`, {
          text,
        }),
      );
      return response.data;
    } catch (error) {
      console.error('Error generating embedding:', error.message);
      throw new HttpException(
        'Failed to generate embedding',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async queryChatbot(request: ChatbotQueryRequest): Promise<ChatbotResponse> {
    try {
      const response = await firstValueFrom(
        this.httpService.post<ChatbotResponse>(`${this.pythonServiceUrl}/chatbot/query`, request),
      );
      return response.data;
    } catch (error) {
      console.error('Error querying chatbot:', error.message);
      throw new HttpException(
        'Failed to process chatbot query',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async checkHealth(): Promise<any> {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.pythonServiceUrl}/health`),
      );
      return response.data;
    } catch (error) {
      return {
        status: 'unhealthy',
        error: error.message,
      };
    }
  }
}



