import {
  IsString,
  IsNotEmpty,
  IsDateString,
  IsOptional,
  IsNumber,
  IsIn,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import type { QuizType } from '../schemas/quiz.schema';

export class CreateQuizDto {
  @ApiProperty({ description: 'Title of the quiz/assignment' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ description: 'Course name' })
  @IsString()
  @IsNotEmpty()
  course: string;

  @ApiProperty({ description: 'Topic/subject' })
  @IsString()
  @IsNotEmpty()
  topic: string;

  @ApiProperty({ description: 'Due date and time' })
  @IsDateString()
  @IsNotEmpty()
  dueTo: Date;

  @ApiProperty({
    description: 'Type of assessment',
    enum: ['quiz', 'assignment'],
    default: 'quiz',
  })
  @IsIn(['quiz', 'assignment'])
  @IsOptional()
  type?: QuizType;

  @ApiProperty({ description: 'Maximum points', default: 100 })
  @IsNumber()
  @IsOptional()
  maxPoints?: number;

  @ApiProperty({ description: 'Duration in minutes', default: 60 })
  @IsNumber()
  @IsOptional()
  duration?: number;
}
