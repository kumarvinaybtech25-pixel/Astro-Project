import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { UserProfile } from './entities/user-profile.entity';
import { UserRole } from './entities/user-role.entity';
import { RolesService } from '../roles/roles.service';
import { RoleEnum } from '../roles/enums/role.enum';
import { UpdateUserProfileDto } from './dto/update-user-profile.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(UserProfile)
    private readonly profileRepository: Repository<UserProfile>,
    @InjectRepository(UserRole)
    private readonly userRoleRepository: Repository<UserRole>,
    private readonly rolesService: RolesService,
  ) {}

  async findById(id: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { id },
      relations: {
        userRoles: {
          role: true,
        },
        profile: true,
      },
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { email: email.toLowerCase().trim() },
      relations: {
        userRoles: {
          role: true,
        },
        profile: true,
      },
    });
  }

  async findByPhone(phone: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { phone: phone.trim() },
      relations: {
        userRoles: {
          role: true,
        },
        profile: true,
      },
    });
  }

  async create(data: {
    email?: string;
    phone?: string;
    passwordHash?: string;
    googleId?: string;
    fullName?: string;
    role?: RoleEnum;
  }): Promise<User> {
    const user = this.userRepository.create({
      email: data.email ? data.email.toLowerCase().trim() : null,
      phone: data.phone ? data.phone.trim() : null,
      passwordHash: data.passwordHash || null,
      googleId: data.googleId || null,
      isActive: true,
      isVerified: true,
    });

    const savedUser = await this.userRepository.save(user);

    // Create associated user profile
    const profile = this.profileRepository.create({
      userId: savedUser.id,
      fullName: data.fullName || null,
    });
    await this.profileRepository.save(profile);

    // Assign role (defaults to CUSTOMER if not specified)
    const targetRole = data.role || RoleEnum.CUSTOMER;
    await this.assignRole(savedUser.id, targetRole);

    return (await this.findById(savedUser.id))!;
  }

  async assignRole(userId: string, targetRole: RoleEnum): Promise<void> {
    const role = await this.rolesService.findByName(targetRole);
    if (role) {
      const existing = await this.userRoleRepository.findOne({
        where: { userId, roleId: role.id },
      });
      if (!existing) {
        const userRole = this.userRoleRepository.create({
          userId,
          roleId: role.id,
        });
        await this.userRoleRepository.save(userRole);
      }
    }
  }

  async updateRefreshToken(userId: string, refreshTokenHash: string | null): Promise<void> {
    await this.userRepository.update(userId, { refreshTokenHash });
  }

  async updateProfile(
    userId: string,
    updateDto: UpdateUserProfileDto,
  ): Promise<UserProfile> {
    let profile = await this.profileRepository.findOne({ where: { userId } });
    if (!profile) {
      profile = this.profileRepository.create({ userId, ...updateDto });
    } else {
      Object.assign(profile, updateDto);
    }
    return this.profileRepository.save(profile);
  }

  async getDashboardSummary(userId: string) {
    const user = await this.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const roles = user.userRoles?.map((ur) => ur.role?.name) || [];

    return {
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
        fullName: user.profile?.fullName,
        avatarUrl: user.profile?.avatarUrl,
        roles,
        createdAt: user.createdAt,
      },
      stats: {
        upcomingPoojasCount: 0,
        upcomingConsultationsCount: 0,
        numerologyReportsCount: 0,
        enrolledCoursesCount: 0,
      },
      recentActivity: [],
    };
  }
}
