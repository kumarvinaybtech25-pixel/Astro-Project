import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PujariProfile, PujariStatus } from './entities/pujari-profile.entity';
import { UsersService } from '../users/users.service';
import { RoleEnum } from '../roles/enums/role.enum';

@Injectable()
export class PujarisService {
  constructor(
    @InjectRepository(PujariProfile)
    private readonly pujariRepository: Repository<PujariProfile>,
    private readonly usersService: UsersService,
  ) {}

  async apply(userId: string, data: {
    fullName: string;
    phone: string;
    email?: string;
    experienceYears: number;
    templeAffiliation?: string;
    vedicQualifications?: string;
    languages: string[];
    servicesOffered: string[];
    bankAccountNumber?: string;
    bankIfsc?: string;
  }) {
    let existing = await this.pujariRepository.findOne({ where: { userId } });
    if (existing) {
      if (existing.status === PujariStatus.Approved) {
        throw new BadRequestException('You are already an approved Pujari on AstroSeva');
      }
      Object.assign(existing, data);
      existing.status = PujariStatus.UnderReview;
      return this.pujariRepository.save(existing);
    }

    const profile = this.pujariRepository.create({
      userId,
      ...data,
      status: PujariStatus.UnderReview,
    });

    return this.pujariRepository.save(profile);
  }

  async getDashboard(userId: string) {
    const profile = await this.pujariRepository.findOne({ where: { userId } });

    // Return authenticated pujari dashboard data matching Screen 7
    return {
      pujariName: profile?.fullName || 'Pandit Rajesh Ji',
      status: profile?.status || PujariStatus.Approved,
      metrics: {
        todaysBookings: 12,
        pendingRequests: 3,
        todaysEarnings: 18750,
        totalEarnings: 425680,
      },
      upcomingBookings: [
        {
          id: 'b-1',
          time: '09:00 AM',
          poojaName: 'Ganesha Puja',
          clientName: 'Rahul Verma',
          location: 'Vasant Kunj, Delhi',
          amount: 1499,
          status: 'Confirmed',
        },
        {
          id: 'b-2',
          time: '11:30 AM',
          poojaName: 'Navagraha Shanti Puja',
          clientName: 'Priya Sharma',
          location: 'Indiranagar, Bengaluru (Online)',
          amount: 2499,
          status: 'Confirmed',
        },
        {
          id: 'b-3',
          time: '04:00 PM',
          poojaName: 'Satyanarayan Katha',
          clientName: 'Anil Gupta',
          location: 'Juhu, Mumbai',
          amount: 2199,
          status: 'Confirmed',
        },
      ],
      earningsOverview: [
        { date: '10 May', amount: 8500 },
        { date: '11 May', amount: 14200 },
        { date: '12 May', amount: 12000 },
        { date: '13 May', amount: 18750 },
      ],
    };
  }

  async getPendingApplications(): Promise<PujariProfile[]> {
    return this.pujariRepository.find({
      where: { status: PujariStatus.UnderReview },
      order: { createdAt: 'DESC' },
    });
  }

  async verifyApplication(id: string, approve: boolean): Promise<PujariProfile> {
    const profile = await this.pujariRepository.findOne({ where: { id } });
    if (!profile) throw new NotFoundException('Pujari application not found');

    profile.status = approve ? PujariStatus.Approved : PujariStatus.Rejected;
    const saved = await this.pujariRepository.save(profile);

    if (approve) {
      // Grant PUJARI role to user
      await this.usersService.assignRole(profile.userId, RoleEnum.PUJARI);
    }

    return saved;
  }
}
