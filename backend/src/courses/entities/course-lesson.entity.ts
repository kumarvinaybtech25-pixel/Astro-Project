import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Course } from './course.entity';

@Entity('course_lessons')
export class CourseLesson {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'course_id', type: 'uuid' })
  courseId: string;

  @ManyToOne(() => Course, (c) => c.lessons, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'course_id' })
  course: Course;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ name: 'duration_minutes', type: 'int', default: 20 })
  durationMinutes: number;

  @Column({ name: 'order_index', type: 'int', default: 1 })
  orderIndex: number;

  @Column({ name: 'video_url', type: 'text', nullable: true })
  videoUrl: string | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
