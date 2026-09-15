import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { Role } from '../roles/entities/role.entity';
import { User } from '../users/entities/user.entity';
import { UserRole } from '../users/entities/user-role.entity';
import { UserProfile } from '../users/entities/user-profile.entity';
import { OtpRequest } from '../auth/entities/otp-request.entity';
import { AuditLog } from '../auth/entities/audit-log.entity';

import { PoojaCategory } from '../poojas/entities/pooja-category.entity';
import { Pooja } from '../poojas/entities/pooja.entity';
import { PoojaImage } from '../poojas/entities/pooja-image.entity';

import { Booking } from '../bookings/entities/booking.entity';
import { BookingAddress } from '../bookings/entities/booking-address.entity';

import { PaymentTransaction } from '../payments/entities/payment-transaction.entity';

import { ExpertProfile } from '../consultations/entities/expert-profile.entity';
import { Consultation } from '../consultations/entities/consultation.entity';
import { Review } from '../consultations/entities/review.entity';

import { NumerologyReport } from '../numerology/entities/numerology-report.entity';

import { Course } from '../courses/entities/course.entity';
import { CourseLesson } from '../courses/entities/course-lesson.entity';
import { CourseEnrollment } from '../courses/entities/course-enrollment.entity';

import { PujariProfile } from '../pujaris/entities/pujari-profile.entity';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const dbType = configService.get<string>('DB_TYPE', 'sqlite');

        const entities = [
          Role,
          User,
          UserRole,
          UserProfile,
          OtpRequest,
          AuditLog,
          PoojaCategory,
          Pooja,
          PoojaImage,
          Booking,
          BookingAddress,
          PaymentTransaction,
          ExpertProfile,
          Consultation,
          Review,
          NumerologyReport,
          Course,
          CourseLesson,
          CourseEnrollment,
          PujariProfile,
        ];

        if (dbType === 'postgres') {
          return {
            type: 'postgres',
            host: configService.get<string>('DB_HOST', 'localhost'),
            port: configService.get<number>('DB_PORT', 5432),
            username: configService.get<string>('DB_USERNAME', 'postgres'),
            password: configService.get<string>('DB_PASSWORD', 'postgres'),
            database: configService.get<string>('DB_NAME', 'astroseva'),
            entities,
            synchronize: true,
            logging: configService.get<string>('NODE_ENV') === 'development',
          } as any;
        }

        // better-sqlite3 zero-config mode
        return {
          type: 'better-sqlite3',
          database: configService.get<string>('DB_DATABASE', 'astroseva.sqlite'),
          entities,
          synchronize: true,
          logging: false,
        } as any;
      },
    }),
  ],
})
export class DatabaseModule {}
