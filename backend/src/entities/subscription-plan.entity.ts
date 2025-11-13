import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('subscription_plans')
export class SubscriptionPlan {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({ name: 'billing_period' })
  billingPeriod: string;

  @Column({ type: 'jsonb', default: '[]' })
  features: string[];

  @Column({ name: 'max_use_cases', type: 'int', nullable: true })
  maxUseCases: number;

  @Column({ name: 'max_leads', type: 'int', nullable: true })
  maxLeads: number;

  @Column({ default: true })
  active: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}



