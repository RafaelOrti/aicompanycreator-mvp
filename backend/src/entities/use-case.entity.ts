import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { ProviderProfile } from './provider-profile.entity';

export enum UseCaseStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
}

@Entity('use_cases')
export class UseCase {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'provider_id' })
  providerId: string;

  @ManyToOne(() => ProviderProfile, provider => provider.useCases)
  @JoinColumn({ name: 'provider_id' })
  provider: ProviderProfile;

  @Column()
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ nullable: true })
  industry: string;

  @Column({ type: 'text', nullable: true })
  problem: string;

  @Column({ type: 'text', nullable: true })
  solution: string;

  @Column({ type: 'text', nullable: true })
  results: string;

  @Column({ type: 'jsonb', default: '[]' })
  technologies: string[];

  @Column({ type: 'jsonb', default: '{}' })
  metrics: Record<string, any>;

  @Column({ type: 'jsonb', default: '[]' })
  images: string[];

  @Column({
    type: 'enum',
    enum: UseCaseStatus,
    default: UseCaseStatus.PUBLISHED,
  })
  status: UseCaseStatus;

  @Column({ type: 'vector', nullable: true })
  embedding: string; // Stored as pgvector type

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}



