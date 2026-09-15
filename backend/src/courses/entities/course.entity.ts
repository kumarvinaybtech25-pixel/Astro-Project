import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { CourseLesson } from './course-lesson.entity';

@Entity('courses')
export class Course {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'varchar', length: 100 })
  level: string; // 'All Courses', 'Beginner', 'Intermediate', 'Advanced', 'Certification'

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'int' })
  price: number; // In INR

  @Column({ name: 'lessons_count', type: 'int', default: 12 })
  lessonsCount: number;

  @Column({ name: 'duration_hours', type: 'int', default: 6 })
  durationHours: number;

  @Column({ type: 'float', default: 4.8 })
  rating: number;

  @Column({ name: 'students_count', type: 'int', default: 120 })
  studentsCount: number;

  @Column({ name: 'has_certificate', type: 'boolean', default: true })
  hasCertificate: boolean;

  @Column({ name: 'instructor_name', type: 'varchar', length: 255, default: 'Neha Rao' })
  instructorName: string;

  @Column({ name: 'instructor_title', type: 'varchar', length: 255, default: 'Master Numerologist' })
  instructorTitle: string;

  @OneToMany(() => CourseLesson, (lesson) => lesson.course, { cascade: true, eager: true })
  lessons: CourseLesson[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
