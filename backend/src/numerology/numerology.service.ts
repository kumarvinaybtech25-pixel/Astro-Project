import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NumerologyReport } from './entities/numerology-report.entity';
import { NumerologyEngine, NumerologyResult } from './numerology.engine';
import { HoroscopeEngine } from './horoscope.engine';

@Injectable()
export class NumerologyService {
  constructor(
    @InjectRepository(NumerologyReport)
    private readonly reportRepository: Repository<NumerologyReport>,
  ) {}

  calculateFree(name: string, dob: string): NumerologyResult {
    return NumerologyEngine.calculateComplete(name, dob);
  }

  async generateAndSaveReport(
    userId: string | null,
    name: string,
    dob: string,
    isPremium = false,
  ): Promise<NumerologyReport> {
    const result = NumerologyEngine.calculateComplete(name, dob);
    result.isPremium = isPremium;

    const report = this.reportRepository.create({
      userId: userId || null,
      fullName: name,
      dateOfBirth: dob,
      lifePathNumber: result.lifePathNumber,
      destinyNumber: result.destinyNumber,
      luckyNumber: result.luckyNumber,
      reportData: result,
      isPremium,
    });

    return this.reportRepository.save(report);
  }

  async getHistory(userId: string): Promise<NumerologyReport[]> {
    return this.reportRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async getReportById(id: string): Promise<NumerologyReport> {
    const report = await this.reportRepository.findOne({ where: { id } });
    if (!report) {
      throw new NotFoundException('Numerology report not found');
    }
    return report;
  }

  getDailyHoroscope(sign: string) {
    return HoroscopeEngine.getDailyHoroscope(sign);
  }

  getZodiacSigns() {
    return Object.values(HoroscopeEngine.ZODIAC_SIGNS);
  }

  checkCompatibility(sign1: string, sign2: string) {
    return HoroscopeEngine.checkCompatibility(sign1, sign2);
  }
}
