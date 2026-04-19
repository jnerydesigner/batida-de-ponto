import { IsDateString, IsEnum, IsOptional, Matches } from 'class-validator';
import { ActivityPeriod } from '../../../shared/enums/activity-period.enum';

export class UpdateActivityDto {
  @IsOptional()
  @IsDateString()
  date?: string;

  @IsOptional()
  @Matches(/^\d{2}:\d{2}$/)
  startTime?: string;

  @IsOptional()
  @Matches(/^\d{2}:\d{2}$/)
  endTime?: string;

  @IsOptional()
  @IsEnum(ActivityPeriod)
  period?: ActivityPeriod;

  @IsOptional()
  description?: string;
}
