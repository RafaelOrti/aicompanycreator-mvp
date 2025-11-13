import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UseCase, UseCaseStatus } from '../entities/use-case.entity';
import { Lead, LeadStatus } from '../entities/lead.entity';
import { ProviderProfile } from '../entities/provider-profile.entity';
import { EmbeddingsService, ChatbotQueryRequest } from '../embeddings/embeddings.service';

@Injectable()
export class ClientsService {
  constructor(
    @InjectRepository(UseCase)
    private useCaseRepository: Repository<UseCase>,
    @InjectRepository(Lead)
    private leadRepository: Repository<Lead>,
    @InjectRepository(ProviderProfile)
    private providerProfileRepository: Repository<ProviderProfile>,
    private embeddingsService: EmbeddingsService,
  ) {}

  async getDashboard() {
    // Get featured providers
    const featuredProviders = await this.providerProfileRepository
      .createQueryBuilder('provider')
      .leftJoinAndSelect('provider.useCases', 'useCase')
      .where('useCase.status = :status', { status: UseCaseStatus.PUBLISHED })
      .groupBy('provider.id')
      .having('COUNT(useCase.id) > 0')
      .limit(3)
      .getMany();

    // Get recommended cases
    const recommendedCases = await this.useCaseRepository.find({
      where: { status: UseCaseStatus.PUBLISHED },
      relations: ['provider'],
      order: { createdAt: 'DESC' },
      take: 6,
    });

    return {
      quickPrompts: [
        'Busco un chatbot para soporte al cliente',
        'Necesito optimizar mi cadena de suministro',
        'Quiero implementar análisis predictivo',
        'Busco soluciones de Computer Vision',
      ],
      recommendedCases: recommendedCases.map(uc => ({
        id: uc.id,
        title: uc.title,
        industry: uc.industry,
        technologies: uc.technologies,
        providerName: uc.provider?.companyName || 'Unknown',
      })),
      featuredProviders: featuredProviders.map(fp => ({
        id: fp.id,
        name: fp.companyName,
        description: fp.description,
        technologies: fp.technologies,
        useCasesCount: fp.useCases?.length || 0,
      })),
    };
  }

  async processChatbotQuery(request: ChatbotQueryRequest) {
    return this.embeddingsService.queryChatbot(request);
  }

  async getUseCaseDetail(id: string) {
    const useCase = await this.useCaseRepository.findOne({
      where: { id, status: UseCaseStatus.PUBLISHED },
      relations: ['provider'],
    });

    if (!useCase) {
      throw new NotFoundException('Use case not found');
    }

    return {
      ...useCase,
      provider: {
        id: useCase.provider.id,
        name: useCase.provider.companyName,
        description: useCase.provider.description,
        website: useCase.provider.website,
        logoUrl: useCase.provider.logoUrl,
        location: useCase.provider.location,
        technologies: useCase.provider.technologies,
        certifications: useCase.provider.certifications,
      },
    };
  }

  async searchUseCases(filters: {
    query?: string;
    industry?: string;
    technologies?: string[];
    limit?: number;
    offset?: number;
  }) {
    const qb = this.useCaseRepository
      .createQueryBuilder('useCase')
      .leftJoinAndSelect('useCase.provider', 'provider')
      .where('useCase.status = :status', { status: UseCaseStatus.PUBLISHED });

    if (filters.industry) {
      qb.andWhere('useCase.industry = :industry', { industry: filters.industry });
    }

    if (filters.technologies && filters.technologies.length > 0) {
      qb.andWhere('useCase.technologies && ARRAY[:...technologies]::varchar[]', {
        technologies: filters.technologies,
      });
    }

    if (filters.query) {
      qb.andWhere(
        '(useCase.title ILIKE :query OR useCase.description ILIKE :query)',
        { query: `%${filters.query}%` },
      );
    }

    const [results, total] = await qb
      .orderBy('useCase.createdAt', 'DESC')
      .skip(filters.offset || 0)
      .take(filters.limit || 10)
      .getManyAndCount();

    return {
      results: results.map(uc => ({
        id: uc.id,
        title: uc.title,
        description: uc.description,
        industry: uc.industry,
        technologies: uc.technologies,
        metrics: uc.metrics,
        providerName: uc.provider?.companyName || 'Unknown',
        providerId: uc.provider?.id,
      })),
      total,
      offset: filters.offset || 0,
      limit: filters.limit || 10,
    };
  }

  async getClientProjects(clientId: string) {
    const leads = await this.leadRepository.find({
      where: { clientId },
      relations: ['useCase', 'provider'],
      order: { createdAt: 'DESC' },
    });

    return leads.map(lead => ({
      id: lead.id,
      useCaseTitle: lead.useCase?.title || 'N/A',
      providerName: lead.provider?.companyName || 'N/A',
      status: lead.status,
      matchScore: lead.matchScore,
      createdAt: lead.createdAt,
      message: lead.message,
    }));
  }

  async createLead(clientId: string, data: {
    providerId: string;
    useCaseId?: string;
    message?: string;
    clientNeeds?: string;
    matchScore?: number;
  }) {
    const lead = this.leadRepository.create({
      clientId,
      providerId: data.providerId,
      useCaseId: data.useCaseId,
      message: data.message,
      clientNeeds: data.clientNeeds,
      matchScore: data.matchScore,
      status: LeadStatus.NEW,
    });

    return this.leadRepository.save(lead);
  }
}
