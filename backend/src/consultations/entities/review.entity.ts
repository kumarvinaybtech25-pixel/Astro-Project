import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { ExpertProfile } from './expert-profile.entity';
import { User } from '../../users/entities/user.entity';

@Entity('reviews')
export class Review {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @ManyToOne(() => User, { eager: true })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Index()
  @Column({ name: 'expert_id', type: 'uuid', nullable: true })
  expertId: string | null;

  @ManyToOne(() => ExpertProfile, (e) => e.reviews, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'expert_id' })
  expert: ExpertProfile | null;

  @Column({ name: 'pooja_id', type: 'uuid', nullable: true })
  poojaId: string | null;

  @Column({ type: 'int' })
  rating: number; // 1 to 5

  @Column({ type: 'text' })
  comment: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
