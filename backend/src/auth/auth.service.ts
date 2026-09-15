import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { OtpService } from './otp.service';
import { SendOtpDto } from './dto/send-otp.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { User } from '../users/entities/user.entity';
import { RoleEnum } from '../roles/enums/role.enum';
import { OtpPurpose } from './entities/otp-request.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly otpService: OtpService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async sendOtp(dto: SendOtpDto) {
    return this.otpService.generateAndSendOtp(dto.identifier, OtpPurpose.LOGIN);
  }

  async verifyOtp(dto: VerifyOtpDto) {
    await this.otpService.verifyOtp(dto.identifier, dto.otp, OtpPurpose.LOGIN);

    // Check if user exists by phone or email
    const isEmail = dto.identifier.includes('@');
    let user = isEmail
      ? await this.usersService.findByEmail(dto.identifier)
      : await this.usersService.findByPhone(dto.identifier);

    // If user does not exist, auto-create as CUSTOMER (or specified role)
    if (!user) {
      user = await this.usersService.create({
        email: isEmail ? dto.identifier : undefined,
        phone: !isEmail ? dto.identifier : undefined,
        fullName: dto.fullName,
        role: dto.role || RoleEnum.CUSTOMER,
      });
    }

    return this.generateTokens(user);
  }

  async register(dto: RegisterDto) {
    if (!dto.email && !dto.phone) {
      throw new BadRequestException('Either email or phone is required');
    }

    if (dto.email) {
      const existing = await this.usersService.findByEmail(dto.email);
      if (existing) {
        throw new ConflictException('Email already registered');
      }
    }

    if (dto.phone) {
      const existing = await this.usersService.findByPhone(dto.phone);
      if (existing) {
        throw new ConflictException('Phone already registered');
      }
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);

    const user = await this.usersService.create({
      email: dto.email,
      phone: dto.phone,
      passwordHash,
      fullName: dto.fullName,
      role: dto.role || RoleEnum.CUSTOMER,
    });

    return this.generateTokens(user);
  }

  async login(dto: LoginDto) {
    const isEmail = dto.identifier.includes('@');
    const user = isEmail
      ? await this.usersService.findByEmail(dto.identifier)
      : await this.usersService.findByPhone(dto.identifier);

    if (!user || !user.passwordHash) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isValidPassword = await bcrypt.compare(
      dto.password,
      user.passwordHash,
    );

    if (!isValidPassword) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.generateTokens(user);
  }

  async refreshTokens(refreshToken: string) {
    if (!refreshToken) {
      throw new UnauthorizedException('Refresh token missing');
    }

    try {
      const refreshSecret = this.configService.get<string>(
        'JWT_REFRESH_SECRET',
        'astroseva_refresh_secret_key_change_in_production_2026',
      );

      const decoded: any = this.jwtService.verify(refreshToken, {
        secret: refreshSecret,
      });

      const user = await this.usersService.findById(decoded.sub);
      if (!user || !user.refreshTokenHash) {
        throw new UnauthorizedException('Invalid refresh session');
      }

      const isTokenValid = await bcrypt.compare(
        refreshToken,
        user.refreshTokenHash,
      );

      if (!isTokenValid) {
        throw new UnauthorizedException('Refresh token revoked');
      }

      return this.generateTokens(user);
    } catch (err) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }

  async logout(userId: string) {
    await this.usersService.updateRefreshToken(userId, null);
    return { message: 'Logged out successfully' };
  }

  private async generateTokens(user: User) {
    const roles = user.userRoles?.map((ur) => ur.role?.name) || [];

    const payload = {
      sub: user.id,
      email: user.email,
      phone: user.phone,
      roles,
    };

    const accessSecret = this.configService.get<string>(
      'JWT_SECRET',
      'astroseva_dev_secret_key_change_in_production_2026',
    );
    const accessExpiry = this.configService.get<string>(
      'JWT_ACCESS_EXPIRATION',
      '15m',
    );

    const refreshSecret = this.configService.get<string>(
      'JWT_REFRESH_SECRET',
      'astroseva_refresh_secret_key_change_in_production_2026',
    );
    const refreshExpiry = this.configService.get<string>(
      'JWT_REFRESH_EXPIRATION',
      '7d',
    );

    const accessToken = this.jwtService.sign(payload, {
      secret: accessSecret,
      expiresIn: accessExpiry as any,
    });

    const refreshToken = this.jwtService.sign(
      { sub: user.id },
      {
        secret: refreshSecret,
        expiresIn: refreshExpiry as any,
      },
    );

    // Hash refresh token into database
    const refreshTokenHash = await bcrypt.hash(refreshToken, 10);
    await this.usersService.updateRefreshToken(user.id, refreshTokenHash);

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
        fullName: user.profile?.fullName,
        avatarUrl: user.profile?.avatarUrl,
        roles,
      },
    };
  }
}
