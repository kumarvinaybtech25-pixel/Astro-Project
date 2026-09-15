import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Pooja } from './pooja.entity';

@Entity('pooja_images')
export class PoojaImage {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'pooja_id', type: 'uuid' })
  poojaId: string;

  @Column({ type: 'text' })
  url: string;

  @Column({ name: 'is_cover', type: 'boolean', default: false })
  isCover: boolean;

  @ManyToOne(() => Pooja, (pooja) => pooja.images, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'pooja_id' })
  pooja: Pooja;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
