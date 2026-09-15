import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  Index,
} from 'typeorm';
import { PoojaCategory } from './pooja-category.entity';
import { PoojaImage } from './pooja-image.entity';

@Entity('poojas')
export class Pooja {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 255, unique: true })
  slug: string;

  @Column({ type: 'text' })
  shortDescription: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'simple-array', nullable: true })
  benefits: string[];

  @Column({ type: 'simple-array', nullable: true })
  includedItems: string[];

  @Column({ type: 'int' })
  price: number; // In INR (₹)

  @Column({ type: 'int', default: 60 })
  durationMinutes: number;

  @Column({ type: 'float', default: 4.9 })
  rating: number;

  @Column({ type: 'int', default: 0 })
  reviewsCount: number;

  @Column({ type: 'boolean', default: true })
  isOnlineAvailable: boolean;

  @Column({ type: 'boolean', default: true })
  isOfflineAvailable: boolean;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ name: 'category_id', type: 'uuid' })
  categoryId: string;

  @ManyToOne(() => PoojaCategory, (category) => category.poojas, { eager: true })
  @JoinColumn({ name: 'category_id' })
  category: PoojaCategory;

  @OneToMany(() => PoojaImage, (img) => img.pooja, { cascade: true, eager: true })
  images: PoojaImage[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
