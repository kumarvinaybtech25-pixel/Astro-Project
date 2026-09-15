import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum PujariStatus {
  Applied = 'Applied',
  UnderReview = 'UnderReview',
  Approved = 'Approved',
  Rejected = 'Rejected',
  Suspended = 'Suspended',
}

@Entity('pujari_profiles')
export class PujariProfile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column({ name: 'user_id', type: 'uuid', unique: true })
  userId: string;

  @OneToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'full_name', type: 'varchar', length: 255 })
  fullName: string;

  @Column({ type: 'varchar', length: 20 })
  phone: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email: string | null;

  @Column({ name: 'experience_years', type: 'int', default: 5 })
  experienceYears: number;

  @Column({ name: 'temple_affiliation', type: 'varchar', length: 255, nullable: true })
  templeAffiliation: string | null;

  @Column({ name: 'vedic_qualifications', type: 'text', nullable: true })
  vedicQualifications: string | null;

  @Column({ type: 'simple-array' })
  languages: string[];

  @Column({ name: 'services_offered', type: 'simple-array' })
  servicesOffered: string[];

  @Column({ name: 'bank_account_number', type: 'varchar', length: 50, nullable: true })
  bankAccountNumber: string | null;

  @Column({ name: 'bank_ifsc', type: 'varchar', length: 20, nullable: true })
  bankIfsc: string | null;

  @Column({
    type: 'varchar',
    length: 50,
    default: PujariStatus.Applied,
  })
  status: PujariStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
