import {
  Injectable,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThan } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { OtpRequest, OtpPurpose } from './entities/otp-request.entity';

@Injectable()
export class OtpService {
  private readonly logger = new Logger(OtpService.name);

  constructor(
    @InjectRepository(OtpRequest)
    private readonly otpRepository: Repository<OtpRequest>,
  ) {}

  async generateAndSendOtp(
    identifier: string,
    purpose: OtpPurpose = OtpPurpose.LOGIN,
  ): Promise<{ message: string; debugOtp?: string }> {
    const cleanIdentifier = identifier.trim();

    // Check rate limit: if requested more than 3 times in last 2 minutes
    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000);
    const recentRequestsCount = await this.otpRepository.count({
      where: {
        identifier: cleanIdentifier,
        createdAt: MoreThan(twoMinutesAgo),
      },
    });

    if (recentRequestsCount >= 4) {
      throw new BadRequestException(
        'Too many OTP requests. Please wait a couple minutes before trying again.',
      );
    }

    // Generate 6-digit numeric OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpHash = await bcrypt.hash(otp, 10);
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes expiry

    const otpRequest = this.otpRepository.create({
      identifier: cleanIdentifier,
      otpHash,
      purpose,
      attempts: 0,
      maxAttempts: 3,
      expiresAt,
    });

    await this.otpRepository.save(otpRequest);

    this.logger.log(`[ASTROSEVA OTP DEV LOG] OTP for ${cleanIdentifier} is: ${otp}`);

    // In production, integrate SMS/Email provider here
    return {
      message: `OTP sent successfully to ${cleanIdentifier}`,
      // Return dev OTP for testing ease in non-production
      ...(process.env.NODE_ENV !== 'production' ? { debugOtp: otp } : {}),
    };
  }

  async verifyOtp(
    identifier: string,
    otp: string,
    purpose: OtpPurpose = OtpPurpose.LOGIN,
  ): Promise<boolean> {
    const cleanIdentifier = identifier.trim();

    const otpRecord = await this.otpRepository.findOne({
      where: {
        identifier: cleanIdentifier,
        purpose,
      },
      order: { createdAt: 'DESC' },
    });

    if (!otpRecord) {
      throw new BadRequestException('No active OTP request found for this number/email');
    }

    if (otpRecord.consumedAt) {
      throw new BadRequestException('This OTP has already been used');
    }

    if (new Date() > otpRecord.expiresAt) {
      throw new BadRequestException('OTP has expired. Please request a new one.');
    }

    if (otpRecord.attempts >= otpRecord.maxAttempts) {
      throw new BadRequestException(
        'Maximum verification attempts exceeded. Please request a new OTP.',
      );
    }

    const isValid = await bcrypt.compare(otp, otpRecord.otpHash);
    if (!isValid) {
      otpRecord.attempts += 1;
      await this.otpRepository.save(otpRecord);
      const remaining = otpRecord.maxAttempts - otpRecord.attempts;
      throw new BadRequestException(
        `Invalid OTP. ${remaining} attempt(s) remaining.`,
      );
    }

    otpRecord.consumedAt = new Date();
    await this.otpRepository.save(otpRecord);
    return true;
  }
}
