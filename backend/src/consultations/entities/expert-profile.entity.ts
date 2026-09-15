import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Consultation } from './consultation.entity';
import { Review } from './review.entity';

@Entity('expert_profiles')
export class ExpertProfile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'full_name', type: 'varchar', length: 255 })
  fullName: string;

  @Column({ name: 'avatar_url', type: 'text' })
  avatarUrl: string;

  @Column({ type: 'varchar', length: 100 })
  specialization: string; // e.g. 'Vedic Astrologer', 'Numerologist', 'Vastu Expert', 'Tarot Reader'

  @Column({ name: 'experience_years', type: 'int', default: 5 })
  experienceYears: number;

  @Column({ name: 'rate_per_minute', type: 'int', default: 29 })
  ratePerMinute: number; // In INR

  @Column({ type: 'float', default: 4.9 })
  rating: number;

  @Column({ name: 'consultations_count', type: 'int', default: 0 })
  consultationsCount: number;

  @Column({ type: 'simple-array' })
  languages: string[];

  @Column({ name: 'is_available_now', type: 'boolean', default: true })
  isAvailableNow: boolean;

  @Column({ type: 'text' })
  about: string;

  @Column({ type: 'simple-array', nullable: true })
  skills: string[];

  @Column({ type: 'varchar', length: 255, nullable: true })
  education: string;

  @OneToMany(() => Consultation, (c) => c.expert)
  consultations: Consultation[];

  @OneToMany(() => Review, (r) => r.expert)
  reviews: Review[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
