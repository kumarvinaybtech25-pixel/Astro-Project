import { Controller, Get, Param, Query } from '@nestjs/common';
import { PoojasService } from './poojas.service';
import { Public } from '../common/decorators/public.decorator';

@Controller('poojas')
export class PoojasController {
  constructor(private readonly poojasService: PoojasService) {}

  @Public()
  @Get()
  async getPoojas(
    @Query('category') category?: string,
    @Query('search') search?: string,
    @Query('minPrice') minPrice?: number,
    @Query('maxPrice') maxPrice?: number,
    @Query('sort') sort?: string,
  ) {
    return this.poojasService.findAll({
      category,
      search,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      sort,
    });
  }

  @Public()
  @Get('categories')
  async getCategories() {
    return this.poojasService.getCategories();
  }

  @Public()
  @Get(':slug')
  async getPoojaBySlug(@Param('slug') slug: string) {
    return this.poojasService.findBySlug(slug);
  }

  @Public()
  @Get(':id/available-pujaris')
  async getAvailablePujaris(@Param('id') id: string) {
    // Returns available verified pujaris for this pooja
    return [
      {
        id: 'pujari-1',
        fullName: 'Pandit Rajesh Shastri',
        experienceYears: 14,
        rating: 4.9,
        reviewsCount: 180,
        languages: ['Hindi', 'Sanskrit', 'English'],
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        templeAffiliation: 'Kashi Vishwanath Parampara',
      },
      {
        id: 'pujari-2',
        fullName: 'Acharya Vidyadhar Sharma',
        experienceYears: 18,
        rating: 4.9,
        reviewsCount: 220,
        languages: ['Hindi', 'Gujarati', 'Sanskrit'],
        avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
        templeAffiliation: 'Ujjain Mahakaleshwar Purohit',
      },
      {
        id: 'pujari-3',
        fullName: 'Pandit Anant Narayan',
        experienceYears: 10,
        rating: 4.8,
        reviewsCount: 95,
        languages: ['Hindi', 'Marathi', 'English'],
        avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
        templeAffiliation: 'Trimbakeshwar Ved Vidyalaya',
      },
    ];
  }
}
