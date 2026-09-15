import {
  Controller,
  Get,
  Post,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CoursesService } from './courses.service';
import { Public } from '../common/decorators/public.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Public()
  @Get()
  async getCourses(@Query('level') level?: string) {
    return this.coursesService.findAll(level);
  }

  @Public()
  @Get(':id')
  async getCourseById(@Param('id') id: string) {
    return this.coursesService.findById(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/enroll')
  async enroll(
    @Param('id') courseId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.coursesService.enroll(userId, courseId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('my/enrolled')
  async getMyCourses(@CurrentUser('id') userId: string) {
    return this.coursesService.getMyCourses(userId);
  }
}
