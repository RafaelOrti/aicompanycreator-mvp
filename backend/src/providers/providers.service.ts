import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProviderProfile } from '../entities/provider-profile.entity';
import { UseCase, UseCaseStatus } from '../entities/use-case.entity';
import { Lead, LeadStatus } from '../entities/lead.entity';
import { SubscriptionPlan } from '../entities/subscription-plan.entity';
import { EmbeddingsService } from '../embeddings/embeddings.service';

export interface CreateUseCaseDto {
  title: string;
  description: string;
  industry?: string;
  problem?: string;
  solution?: string;
  results?: string;
  technologies?: string[];
  metrics?: Record<string, any>;
  images?: string[];
}

export interface UpdateUseCaseDto {
  title?: string;
  description?: string;
  industry?: string;
  problem?: string;
  solution?: string;
  results?: string;
  technologies?: string[];
  metrics?: Record<string, any>;
  images?: string[];
  status?: UseCaseStatus;
}

@Injectable()
export class ProvidersService {
  constructor(
    @InjectRepository(ProviderProfile)
    private providerProfileRepository: Repository<ProviderProfile>,
    @InjectRepository(UseCase)
    private useCaseRepository: Repository<UseCase>,
    @InjectRepository(Lead)
    private leadRepository: Repository<Lead>,
    @InjectRepository(SubscriptionPlan)
    private subscriptionPlanRepository: Repository<SubscriptionPlan>,
    private embeddingsService: EmbeddingsService,
  ) {}

  async getDashboardSummary(providerId: string) {
    const profile = await this.providerProfileRepository.findOne({
      where: { id: providerId },
      relations: ['useCases'],
    });

    if (!profile) {
      throw new NotFoundException('Provider profile not found');
    }

    const publishedUseCases = await this.useCaseRepository.count({
      where: { providerId, status: UseCaseStatus.PUBLISHED },
    });

    const leadsThisMonth = await this.leadRepository
      .createQueryBuilder('lead')
      .where('lead.provider_id = :providerId', { providerId })
      .andWhere('EXTRACT(MONTH FROM lead.created_at) = EXTRACT(MONTH FROM CURRENT_DATE)')
      .andWhere('EXTRACT(YEAR FROM lead.created_at) = EXTRACT(YEAR FROM CURRENT_DATE)')
      .getCount();

    return {
      profileViews: 256, // TODO: Implement view tracking
      searchAppearances: 124, // TODO: Implement search tracking
      publishedUseCases,
      leadsThisMonth,
    };
  }

  async getProfile(providerId: string) {
    const profile = await this.providerProfileRepository.findOne({
      where: { id: providerId },
      relations: ['user'],
    });

    if (!profile) {
      throw new NotFoundException('Provider profile not found');
    }

    return profile;
  }

  async updateProfile(providerId: string, updateData: Partial<ProviderProfile>) {
    const profile = await this.providerProfileRepository.findOne({
      where: { id: providerId },
    });

    if (!profile) {
      throw new NotFoundException('Provider profile not found');
    }

    Object.assign(profile, updateData);
    return this.providerProfileRepository.save(profile);
  }

  async getUseCases(providerId: string): Promise<UseCase[]> {
    return this.useCaseRepository.find({
      where: { providerId },
      order: { createdAt: 'DESC' },
    });
  }

  async createUseCase(providerId: string, createDto: CreateUseCaseDto): Promise<UseCase> {
    // Create use case
    const useCase = this.useCaseRepository.create({
      ...createDto,
      providerId,
      status: UseCaseStatus.DRAFT,
    });

    const savedUseCase = await this.useCaseRepository.save(useCase);

    // Generate embedding for the use case
    try {
      const textToEmbed = `${createDto.title} ${createDto.description} ${createDto.problem || ''} ${createDto.solution || ''} ${createDto.industry || ''} ${(createDto.technologies || []).join(' ')}`;
      
      const embeddingResponse = await this.embeddingsService.generateEmbedding(textToEmbed);
      
      // Update use case with embedding
      savedUseCase.embedding = `[${embeddingResponse.embedding.join(',')}]`;
      await this.useCaseRepository.save(savedUseCase);
    } catch (error) {
      console.error('Error generating embedding for use case:', error);
      // Continue without embedding - can be regenerated later
    }

    return savedUseCase;
  }

  async updateUseCase(
    providerId: string,
    useCaseId: string,
    updateDto: UpdateUseCaseDto,
  ): Promise<UseCase> {
    const useCase = await this.useCaseRepository.findOne({
      where: { id: useCaseId, providerId },
    });

    if (!useCase) {
      throw new NotFoundException('Use case not found');
    }

    Object.assign(useCase, updateDto);
    const savedUseCase = await this.useCaseRepository.save(useCase);

    // Regenerate embedding if content changed
    if (
      updateDto.title ||
      updateDto.description ||
      updateDto.problem ||
      updateDto.solution ||
      updateDto.industry ||
      updateDto.technologies
    ) {
      try {
        const textToEmbed = `${savedUseCase.title} ${savedUseCase.description} ${savedUseCase.problem || ''} ${savedUseCase.solution || ''} ${savedUseCase.industry || ''} ${(savedUseCase.technologies || []).join(' ')}`;
        
        const embeddingResponse = await this.embeddingsService.generateEmbedding(textToEmbed);
        
        savedUseCase.embedding = `[${embeddingResponse.embedding.join(',')}]`;
        await this.useCaseRepository.save(savedUseCase);
      } catch (error) {
        console.error('Error regenerating embedding for use case:', error);
      }
    }

    return savedUseCase;
  }

  async getLeads(providerId: string): Promise<Lead[]> {
    return this.leadRepository.find({
      where: { providerId },
      relations: ['client', 'useCase'],
      order: { createdAt: 'DESC' },
    });
  }

  async updateLeadStatus(providerId: string, leadId: string, status: LeadStatus): Promise<Lead> {
    const lead = await this.leadRepository.findOne({
      where: { id: leadId, providerId },
    });

    if (!lead) {
      throw new NotFoundException('Lead not found');
    }

    lead.status = status;
    return this.leadRepository.save(lead);
  }

  async getSubscription(providerId: string) {
    // TODO: Implement actual subscription logic
    const plans = await this.subscriptionPlanRepository.find({
      where: { active: true },
      order: { price: 'ASC' },
    });

    return {
      currentPlan: {
        plan: 'Premium',
        price: '149 € / mes',
        renewal: '12/12/2025',
        benefits: [
          'Casos de uso ilimitados',
          'Matching prioritario',
          'Evaluaciones automáticas',
          'Reportes semanales',
        ],
      },
      availablePlans: plans,
    };
  }
}
