import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pooja } from './entities/pooja.entity';
import { PoojaCategory } from './entities/pooja-category.entity';
import { PoojaImage } from './entities/pooja-image.entity';
import { PoojasService } from './poojas.service';
import { PoojasController } from './poojas.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Pooja, PoojaCategory, PoojaImage])],
  providers: [PoojasService],
  controllers: [PoojasController],
  exports: [PoojasService, TypeOrmModule],
})
export class PoojasModule {}
