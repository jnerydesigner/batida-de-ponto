import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { HolidayType } from '../../../shared/enums/holiday-type.enum';

export class CreateHolidayDto {
  @IsNotEmpty()
  name: string;

  @IsDateString()
  date: string;

  @IsEnum(HolidayType)
  type: HolidayType;

  @IsOptional()
  @IsString()
  description?: string;
}
