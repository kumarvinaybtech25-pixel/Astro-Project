import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { ExpertProfile } from './expert-profile.entity';
import { ConsultationStatus } from '../enums/consultation-status.enum';

@Entity('consultations')
export class Consultation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @ManyToOne(() => User, { eager: true })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Index()
  @Column({ name: 'expert_id', type: 'uuid' })
  expertId: string;

  @ManyToOne(() => ExpertProfile, (e) => e.consultations, { eager: true })
  @JoinColumn({ name: 'expert_id' })
  expert: ExpertProfile;

  @Column({ name: 'consultation_date', type: 'varchar', length: 30 })
  consultationDate: string; // YYYY-MM-DD

  @Column({ name: 'consultation_time', type: 'varchar', length: 30 })
  consultationTime: string; // e.g. "02:30 PM"

  @Column({ name: 'duration_minutes', type: 'int', default: 30 })
  durationMinutes: number;

  @Column({ type: 'int' })
  amount: number; // Server-calculated amount

  @Column({
    type: 'varchar',
    length: 50,
    default: ConsultationStatus.PendingPayment,
  })
  status: ConsultationStatus;

  @Column({ name: 'video_room_id', type: 'varchar', length: 100, nullable: true })
  videoRoomId: string | null;

  @Column({ type: 'text', nullable: true })
  topic: string | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
