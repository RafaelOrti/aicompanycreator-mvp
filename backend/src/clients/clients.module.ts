import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientsController } from './clients.controller';
import { ClientsService } from './clients.service';
import { UseCase } from '../entities/use-case.entity';
import { Lead } from '../entities/lead.entity';
import { ProviderProfile } from '../entities/provider-profile.entity';
import { EmbeddingsModule } from '../embeddings/embeddings.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([UseCase, Lead, ProviderProfile]),
    EmbeddingsModule,
  ],
  controllers: [ClientsController],
  providers: [ClientsService],
  exports: [ClientsService],
})
export class ClientsModule {}
