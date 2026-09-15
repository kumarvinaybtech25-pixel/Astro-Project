import { Controller, Post, Get, Body } from '@nestjs/common';
import { AiService } from './ai.service';
import { Public } from '../common/decorators/public.decorator';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Public()
  @Get('quick-prompts')
  getQuickPrompts() {
    return this.aiService.getQuickPrompts();
  }

  @Public()
  @Post('chat')
  async chat(
    @Body()
    body: {
      message: string;
      userName?: string;
      dob?: string;
      history?: any[];
    },
  ) {
    return this.aiService.generateResponse(body);
  }
}
