import { Injectable, OnModuleInit, NotFoundException, ConflictException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from './entities/course.entity';
import { CourseLesson } from './entities/course-lesson.entity';
import { CourseEnrollment } from './entities/course-enrollment.entity';

@Injectable()
export class CoursesService implements OnModuleInit {
  private readonly logger = new Logger(CoursesService.name);

  constructor(
    @InjectRepository(Course)
    private readonly courseRepository: Repository<Course>,
    @InjectRepository(CourseLesson)
    private readonly lessonRepository: Repository<CourseLesson>,
    @InjectRepository(CourseEnrollment)
    private readonly enrollmentRepository: Repository<CourseEnrollment>,
  ) {}

  async onModuleInit() {
    await this.seedCourses();
  }

  async findAll(level?: string): Promise<Course[]> {
    const qb = this.courseRepository
      .createQueryBuilder('course')
      .leftJoinAndSelect('course.lessons', 'lessons');

    if (level && level !== 'All Courses') {
      qb.andWhere('LOWER(course.level) = LOWER(:lvl)', { lvl: level });
    }

    qb.orderBy('course.price', 'ASC');
    return qb.getMany();
  }

  async findById(id: string): Promise<Course> {
    const course = await this.courseRepository.findOne({
      where: { id },
      relations: { lessons: true },
    });

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    return course;
  }

  async enroll(userId: string, courseId: string) {
    const course = await this.findById(courseId);
    if (!course) throw new NotFoundException('Course not found');

    const existing = await this.enrollmentRepository.findOne({
      where: { userId, courseId },
    });

    if (existing) {
      return { message: 'Already enrolled', enrollment: existing };
    }

    const enrollment = this.enrollmentRepository.create({
      userId,
      courseId,
      progressPercentage: 10,
    });

    const saved = await this.enrollmentRepository.save(enrollment);
    return {
      message: 'Successfully enrolled in course',
      enrollment: saved,
    };
  }

  async getMyCourses(userId: string): Promise<CourseEnrollment[]> {
    return this.enrollmentRepository.find({
      where: { userId },
      relations: { course: true },
      order: { createdAt: 'DESC' },
    });
  }

  async seedCourses() {
    const count = await this.courseRepository.count();
    if (count > 0) return;

    const data = [
      {
        title: 'Numerology Foundation 101',
        level: 'Beginner',
        description: 'Learn the core principles of sacred numbers 1 through 9, calculation methods, and planetary vibrations.',
        price: 1999,
        lessonsCount: 12,
        durationHours: 6,
        rating: 4.7,
        studentsCount: 210,
        hasCertificate: true,
        instructorName: 'Neha Rao',
        instructorTitle: 'Master Numerologist',
        lessons: [
          { title: 'Introduction to Vedic & Pythagorean Numerology', durationMinutes: 25, orderIndex: 1 },
          { title: 'Decoding Numbers 1 to 9 & Ruling Planets', durationMinutes: 35, orderIndex: 2 },
          { title: 'How to Calculate Your Life Path & Destiny', durationMinutes: 30, orderIndex: 3 },
          { title: 'Lucky Numbers, Colors & Remedies in Daily Practice', durationMinutes: 40, orderIndex: 4 },
        ],
      },
      {
        title: 'Life Path Mastery',
        level: 'Intermediate',
        description: 'Deep dive into Life Path dynamics, Karmic Debt numbers 13, 14, 16, 19, and Master Numbers 11, 22, 33.',
        price: 2999,
        lessonsCount: 16,
        durationHours: 8,
        rating: 4.8,
        studentsCount: 145,
        hasCertificate: true,
        instructorName: 'Dr. Arvind Sharma',
        instructorTitle: 'Vedic Astrologer & Scholar',
        lessons: [
          { title: 'The Sacred Anatomy of Master Numbers', durationMinutes: 45, orderIndex: 1 },
          { title: 'Karmic Debt Numbers & Their Soul Resolution', durationMinutes: 40, orderIndex: 2 },
          { title: 'Relationship Compatibility & Grid Analysis', durationMinutes: 50, orderIndex: 3 },
          { title: 'Pinnacle & Challenge Cycles Across Lifetimes', durationMinutes: 45, orderIndex: 4 },
        ],
      },
      {
        title: 'Advanced Numerology & Predictive Systems',
        level: 'Advanced',
        description: 'Master predictive forecasting, annual personal year numbers, name spelling correction, and business numerology.',
        price: 6999,
        lessonsCount: 24,
        durationHours: 14,
        rating: 4.9,
        studentsCount: 88,
        hasCertificate: true,
        instructorName: 'Pandit Rajesh Ji',
        instructorTitle: 'Senior Acharya',
        lessons: [
          { title: 'The Science of Name Correction & Sound Vibrations', durationMinutes: 55, orderIndex: 1 },
          { title: 'Personal Year & Month Prediction Calculations', durationMinutes: 50, orderIndex: 2 },
          { title: 'Corporate Numerology & Business Brand Optimization', durationMinutes: 60, orderIndex: 3 },
          { title: 'Consultation Ethics & Professional Practice', durationMinutes: 45, orderIndex: 4 },
        ],
      },
    ];

    for (const c of data) {
      const { lessons, ...courseInfo } = c;
      const course = this.courseRepository.create(courseInfo);
      const savedCourse = await this.courseRepository.save(course);

      for (const l of lessons) {
        const lesson = this.lessonRepository.create({
          courseId: savedCourse.id,
          ...l,
        });
        await this.lessonRepository.save(lesson);
      }
      this.logger.log(`Seeded course: ${savedCourse.title}`);
    }
  }
}
