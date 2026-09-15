import { Controller, Get } from '@nestjs/common';
import { Public } from './common/decorators/public.decorator';

@Controller()
export class AppController {
  @Public()
  @Get()
  getRoot() {
    return {
      name: 'AstroSeva Backend API',
      status: 'online',
      version: '1.0.0',
      message: '🕉️ Welcome to AstroSeva Sacred API',
      frontendUrl: 'http://localhost:3000',
      swaggerDocs: 'http://localhost:4000/api/docs',
      keyEndpoints: {
        poojas: '/api/poojas',
        experts: '/api/consultations/experts',
        courses: '/api/courses',
        numerology: '/api/numerology/calculate',
        horoscope: '/api/numerology/horoscope/daily?sign=Leo',
        aiChat: '/api/ai/chat',
      },
    };
  }
}
