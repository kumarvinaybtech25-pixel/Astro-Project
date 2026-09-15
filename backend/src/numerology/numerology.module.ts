import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NumerologyReport } from './entities/numerology-report.entity';
import { NumerologyService } from './numerology.service';
import { NumerologyController } from './numerology.controller';

@Module({
  imports: [TypeOrmModule.forFeature([NumerologyReport])],
  providers: [NumerologyService],
  controllers: [NumerologyController],
  exports: [NumerologyService, TypeOrmModule],
})
export class NumerologyModule {}
