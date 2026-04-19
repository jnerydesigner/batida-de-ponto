import { IsDateString, IsEnum, IsNotEmpty, Matches } from 'class-validator';
import { ActivityPeriod } from '../../../shared/enums/activity-period.enum';

export class CreateActivityDto {
  @IsDateString()
  date: string;

  @Matches(/^\d{2}:\d{2}$/)
  startTime: string;

  @Matches(/^\d{2}:\d{2}$/)
  endTime: string;

  @IsEnum(ActivityPeriod)
  period: ActivityPeriod;

  @IsNotEmpty()
  description: string;
}
