import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity('numerology_reports')
export class NumerologyReport {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column({ name: 'user_id', type: 'uuid', nullable: true })
  userId: string | null;

  @Column({ name: 'full_name', type: 'varchar', length: 255 })
  fullName: string;

  @Column({ name: 'date_of_birth', type: 'varchar', length: 20 })
  dateOfBirth: string;

  @Column({ name: 'life_path_number', type: 'int' })
  lifePathNumber: number;

  @Column({ name: 'destiny_number', type: 'int' })
  destinyNumber: number;

  @Column({ name: 'lucky_number', type: 'int' })
  luckyNumber: number;

  @Column({ type: 'simple-json' })
  reportData: any;

  @Column({ name: 'is_premium', type: 'boolean', default: false })
  isPremium: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
