import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ActivitiesModule } from './modules/activities/activities.module';
import { DatabaseModule } from './database/database.module';
import { HolidaysModule } from './modules/holidays/holidays.module';
import { ReportsModule } from './modules/reports/reports.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    ActivitiesModule,
    HolidaysModule,
    ReportsModule,
  ],
})
export class AppModule {}
