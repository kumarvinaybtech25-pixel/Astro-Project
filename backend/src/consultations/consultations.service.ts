import {
  Injectable,
  OnModuleInit,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ExpertProfile } from './entities/expert-profile.entity';
import { Consultation } from './entities/consultation.entity';
import { Review } from './entities/review.entity';
import { ConsultationStatus } from './enums/consultation-status.enum';
import { PaymentsService } from '../payments/payments.service';

@Injectable()
export class ConsultationsService implements OnModuleInit {
  private readonly logger = new Logger(ConsultationsService.name);

  constructor(
    @InjectRepository(ExpertProfile)
    private readonly expertRepository: Repository<ExpertProfile>,
    @InjectRepository(Consultation)
    private readonly consultationRepository: Repository<Consultation>,
    @InjectRepository(Review)
    private readonly reviewRepository: Repository<Review>,
    private readonly paymentsService: PaymentsService,
  ) {}

  async onModuleInit() {
    await this.seedExperts();
  }

  async findAllExperts(query?: {
    category?: string;
    language?: string;
    availableOnly?: boolean;
    search?: string;
  }): Promise<ExpertProfile[]> {
    const qb = this.expertRepository
      .createQueryBuilder('expert')
      .leftJoinAndSelect('expert.reviews', 'reviews');

    if (query?.category && query.category !== 'All Experts') {
      qb.andWhere('LOWER(expert.specialization) LIKE LOWER(:category)', {
        category: `%${query.category.replace('s', '')}%`,
      });
    }

    if (query?.search) {
      qb.andWhere(
        '(LOWER(expert.fullName) LIKE LOWER(:s) OR LOWER(expert.specialization) LIKE LOWER(:s) OR LOWER(expert.about) LIKE LOWER(:s))',
        { s: `%${query.search}%` },
      );
    }

    if (query?.availableOnly) {
      qb.andWhere('expert.isAvailableNow = :avail', { avail: true });
    }

    qb.orderBy('expert.rating', 'DESC');
    return qb.getMany();
  }

  async findExpertById(id: string): Promise<ExpertProfile> {
    const expert = await this.expertRepository.findOne({
      where: { id },
      relations: { reviews: true },
    });

    if (!expert) {
      throw new NotFoundException('Expert not found');
    }

    return expert;
  }

  async bookConsultation(
    userId: string,
    params: {
      expertId: string;
      date: string;
      time: string;
      durationMinutes: number;
      topic?: string;
    },
  ) {
    const expert = await this.findExpertById(params.expertId);
    if (!expert) {
      throw new NotFoundException('Expert not found');
    }

    // Backend calculates amount: duration * ratePerMinute
    const duration = params.durationMinutes || 30;
    const amount = expert.ratePerMinute * duration;

    // Generate secure private video room UUID
    const videoRoomId = `astroseva-room-${Math.random().toString(36).substring(2, 10)}-${Date.now()}`;

    const consultation = this.consultationRepository.create({
      userId,
      expertId: expert.id,
      consultationDate: params.date,
      consultationTime: params.time,
      durationMinutes: duration,
      amount,
      status: ConsultationStatus.PendingPayment,
      videoRoomId,
      topic: params.topic || 'General Spiritual Guidance',
    });

    const saved = await this.consultationRepository.save(consultation);

    // Create payment order
    const paymentOrder = await this.paymentsService.createOrder({
      userId,
      amount,
      consultationId: saved.id,
    });

    return {
      consultation: saved,
      paymentOrder,
    };
  }

  async confirmConsultationPayment(params: {
    consultationId: string;
    orderId: string;
    paymentId: string;
    signature?: string;
  }) {
    const consultation = await this.consultationRepository.findOne({
      where: { id: params.consultationId },
    });

    if (!consultation) {
      throw new NotFoundException('Consultation not found');
    }

    await this.paymentsService.verifyPayment({
      orderId: params.orderId,
      paymentId: params.paymentId,
      signature: params.signature,
    });

    consultation.status = ConsultationStatus.Confirmed;
    await this.consultationRepository.save(consultation);

    return {
      success: true,
      message: 'Consultation successfully confirmed',
      consultation: await this.consultationRepository.findOne({
        where: { id: consultation.id },
        relations: { expert: true },
      }),
    };
  }

  async findMyConsultations(userId: string): Promise<Consultation[]> {
    return this.consultationRepository.find({
      where: { userId },
      relations: { expert: true },
      order: { createdAt: 'DESC' },
    });
  }

  async getRoomDetails(consultationId: string, userId: string) {
    const consultation = await this.consultationRepository.findOne({
      where: { id: consultationId },
      relations: { expert: true },
    });

    if (!consultation) {
      throw new NotFoundException('Consultation session not found');
    }

    if (consultation.userId !== userId) {
      // In production, also allow the assigned expert user to join
      throw new BadRequestException('Unauthorized to enter this private consultation room');
    }

    return {
      roomId: consultation.videoRoomId,
      topic: consultation.topic,
      expert: consultation.expert,
      status: consultation.status,
      date: consultation.consultationDate,
      time: consultation.consultationTime,
      duration: consultation.durationMinutes,
    };
  }

  async seedExperts() {
    const existingCount = await this.expertRepository.count();
    if (existingCount > 0) return;

    const expertsData = [
      {
        fullName: 'Dr. Arvind Sharma',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        specialization: 'Vedic Astrologer',
        experienceYears: 12,
        ratePerMinute: 29,
        rating: 4.9,
        consultationsCount: 245,
        languages: ['Hindi', 'English', 'Sanskrit'],
        isAvailableNow: true,
        about: 'Dr. Arvind Sharma is a renowned Vedic Astrologer with more than 12 years of experience in guiding people towards a better life. He specializes in solving problems related to career, marriage, finances, health, and personal growth.',
        skills: ['Kundli Analysis', 'Career Astrology', 'Marriage Matching', 'Gemology'],
        education: 'Ph.D. in Vedic Astrology, Sampurnanand Sanskrit Vishwavidyalaya, Varanasi',
      },
      {
        fullName: 'Neha Rao',
        avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
        specialization: 'Numerologist',
        experienceYears: 8,
        ratePerMinute: 19,
        rating: 4.8,
        consultationsCount: 180,
        languages: ['English', 'Hindi', 'Kannada'],
        isAvailableNow: true,
        about: 'Neha Rao combines Pythagorean and Chaldean numerology to decode your soul blueprint, lucky vibrations, and optimal business and personal name alignments.',
        skills: ['Name Correction', 'Life Path Alignment', 'Destiny Mapping', 'Corporate Numerology'],
        education: 'Certified Master Numerologist & Advanced Pranic Healer',
      },
      {
        fullName: 'Pandit Ramesh Ji',
        avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
        specialization: 'Vastu Expert',
        experienceYears: 15,
        ratePerMinute: 35,
        rating: 4.7,
        consultationsCount: 310,
        languages: ['Hindi', 'Sanskrit', 'Gujarati'],
        isAvailableNow: true,
        about: 'Pandit Ramesh Ji specializes in non-demolition Vedic Vastu rectification for residential homes, factories, and retail shops to manifest prosperity and peace.',
        skills: ['Vastu Shastra', 'Geopathic Stress Correction', 'Industrial Vastu', 'Panch Tattva Balancing'],
        education: 'Acharya in Vastu Shastra & Jyotish, Gurukul Kangri Haridwar',
      },
      {
        fullName: 'Acharya Priya',
        avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
        specialization: 'Tarot Reader',
        experienceYears: 6,
        ratePerMinute: 25,
        rating: 4.9,
        consultationsCount: 140,
        languages: ['English', 'Hindi', 'Punjabi'],
        isAvailableNow: true,
        about: 'Acharya Priya offers intuitive Tarot readings and angelic guidance to unveil hidden blockages and provide clarity on relationships and spiritual life purpose.',
        skills: ['Rider Waite Tarot', 'Osho Zen Tarot', 'Chakra Balancing', 'Aura Reading'],
        education: 'Certified Tarot Grandmaster, International Tarot Guild',
      },
    ];

    for (const exp of expertsData) {
      const expert = this.expertRepository.create(exp);
      const saved = await this.expertRepository.save(expert);
      this.logger.log(`Seeded expert: ${saved.fullName}`);
    }
  }
}
