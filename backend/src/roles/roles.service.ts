import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './entities/role.entity';
import { RoleEnum } from './enums/role.enum';

@Injectable()
export class RolesService implements OnModuleInit {
  private readonly logger = new Logger(RolesService.name);

  constructor(
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
  ) {}

  async onModuleInit() {
    await this.seedRoles();
  }

  async seedRoles() {
    const defaultRoles: { name: RoleEnum; description: string }[] = [
      {
        name: RoleEnum.CUSTOMER,
        description: 'Standard customer role for booking poojas, consultations, and tools',
      },
      {
        name: RoleEnum.PUJARI,
        description: 'Verified temple priest / ritual performer provider',
      },
      {
        name: RoleEnum.CONSULTANT,
        description: 'Astrology, numerology, and vastu expert provider',
      },
      {
        name: RoleEnum.ADMIN,
        description: 'Platform administrative management and approval',
      },
    ];

    for (const roleData of defaultRoles) {
      const existing = await this.roleRepository.findOne({
        where: { name: roleData.name },
      });
      if (!existing) {
        const role = this.roleRepository.create(roleData);
        await this.roleRepository.save(role);
        this.logger.log(`Seeded role: ${roleData.name}`);
      }
    }
  }

  async findByName(name: RoleEnum): Promise<Role | null> {
    return this.roleRepository.findOne({ where: { name } });
  }

  async findAll(): Promise<Role[]> {
    return this.roleRepository.find();
  }
}
