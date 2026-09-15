import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PujariProfile } from './entities/pujari-profile.entity';
import { PujarisService } from './pujaris.service';
import { PujarisController } from './pujaris.controller';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [TypeOrmModule.forFeature([PujariProfile]), UsersModule],
  providers: [PujarisService],
  controllers: [PujarisController],
  exports: [PujarisService, TypeOrmModule],
})
export class PujarisModule {}
