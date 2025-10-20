import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { AnnouncementsModule } from './modules/announcements/announcements.module';
import { QuizzesModule } from './modules/quizzes/quizzes.module';
import configuration from './config/configuration';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    DatabaseModule,
    AnnouncementsModule,
    QuizzesModule,
  ],
})
export class AppModule {}
