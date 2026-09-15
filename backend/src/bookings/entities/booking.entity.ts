import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Pooja } from '../../poojas/entities/pooja.entity';
import { BookingStatus } from '../enums/booking-status.enum';
import { BookingAddress } from './booking-address.entity';

@Entity('bookings')
export class Booking {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @ManyToOne(() => User, { eager: true })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Index()
  @Column({ name: 'pooja_id', type: 'uuid' })
  poojaId: string;

  @ManyToOne(() => Pooja, { eager: true })
  @JoinColumn({ name: 'pooja_id' })
  pooja: Pooja;

  @Column({ name: 'pujari_id', type: 'varchar', length: 100, nullable: true })
  pujariId: string | null;

  @Column({ name: 'pujari_name', type: 'varchar', length: 255, nullable: true })
  pujariName: string | null;

  @Column({ name: 'booking_date', type: 'varchar', length: 30 })
  bookingDate: string; // YYYY-MM-DD

  @Column({ name: 'booking_time', type: 'varchar', length: 30 })
  bookingTime: string; // e.g. "10:00 AM"

  @Column({ type: 'int' })
  amount: number; // In INR calculated by backend

  @Column({
    type: 'varchar',
    length: 50,
    default: BookingStatus.PendingPayment,
  })
  status: BookingStatus;

  @Column({ type: 'text', nullable: true })
  notes: string | null;

  @OneToOne(() => BookingAddress, (addr) => addr.booking, { cascade: true, eager: true })
  address: BookingAddress;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
