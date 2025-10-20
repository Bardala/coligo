import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type QuizDocument = Quiz & Document;

@Schema({
  timestamps: true,
  toJSON: {
    virtuals: true,
    transform: (doc, ret: Record<string, any>) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      ret.id = ret._id;
      delete ret._id;
      delete ret.__v;
      return ret;
    },
  },
})
export class Quiz {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  course: string;

  @Prop({ required: true })
  topic: string;

  @Prop({ required: true })
  dueTo: Date;

  @Prop({ default: 'quiz' }) // 'quiz' or 'assignment'
  type: QuizType;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ default: 100 }) // Maximum points
  maxPoints: number;

  @Prop({ default: 60 }) // Duration in minutes
  duration: number;

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export type QuizType = 'quiz' | 'assignment';
export const QuizSchema = SchemaFactory.createForClass(Quiz);
