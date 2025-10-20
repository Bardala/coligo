import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { QuizzesService } from './quizzes.service';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { UpdateQuizDto } from './dto/update-quiz.dto';
import { Quiz } from './schemas/quiz.schema';

@ApiTags('quizzes')
@Controller('quizzes')
export class QuizzesController {
  constructor(private readonly quizzesService: QuizzesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new quiz/assignment' })
  @ApiResponse({ status: 201, description: 'Quiz created successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async create(@Body() createQuizDto: CreateQuizDto): Promise<Quiz> {
    return this.quizzesService.create(createQuizDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all quizzes/assignments' })
  @ApiResponse({ status: 200, description: 'Return all quizzes' })
  async findAll(): Promise<Quiz[]> {
    return this.quizzesService.findAll();
  }

  @Get('upcoming')
  @ApiOperation({ summary: 'Get upcoming quizzes/assignments' })
  @ApiResponse({ status: 200, description: 'Return upcoming quizzes' })
  async findUpcoming(): Promise<Quiz[]> {
    return this.quizzesService.findUpcoming();
  }

  @Get('course')
  @ApiOperation({ summary: 'Get quizzes by course' })
  @ApiResponse({ status: 200, description: 'Return quizzes by course' })
  @ApiQuery({ name: 'course', description: 'Course name' })
  async findByCourse(@Query('course') course: string): Promise<Quiz[]> {
    return this.quizzesService.findByCourse(course);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get quiz by ID' })
  @ApiResponse({ status: 200, description: 'Return quiz by ID' })
  @ApiResponse({ status: 404, description: 'Quiz not found' })
  @ApiParam({ name: 'id', description: 'Quiz ID' })
  async findOne(@Param('id') id: string): Promise<Quiz> {
    return this.quizzesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update quiz by ID' })
  @ApiResponse({ status: 200, description: 'Quiz updated successfully' })
  @ApiResponse({ status: 404, description: 'Quiz not found' })
  @ApiParam({ name: 'id', description: 'Quiz ID' })
  async update(
    @Param('id') id: string,
    @Body() updateQuizDto: UpdateQuizDto,
  ): Promise<Quiz> {
    return this.quizzesService.update(id, updateQuizDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete quiz by ID' })
  @ApiResponse({ status: 204, description: 'Quiz deleted successfully' })
  @ApiResponse({ status: 404, description: 'Quiz not found' })
  @ApiParam({ name: 'id', description: 'Quiz ID' })
  async remove(@Param('id') id: string): Promise<void> {
    return this.quizzesService.remove(id);
  }
}
