import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProvidersController } from './providers.controller';
import { ProvidersService } from './providers.service';
import { ProviderProfile } from '../entities/provider-profile.entity';
import { UseCase } from '../entities/use-case.entity';
import { Lead } from '../entities/lead.entity';
import { SubscriptionPlan } from '../entities/subscription-plan.entity';
import { EmbeddingsModule } from '../embeddings/embeddings.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ProviderProfile, UseCase, Lead, SubscriptionPlan]),
    EmbeddingsModule,
  ],
  controllers: [ProvidersController],
  providers: [ProvidersService],
  exports: [ProvidersService],
})
export class ProvidersModule {}
