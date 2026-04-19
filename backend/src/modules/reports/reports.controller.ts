import { Controller, Get, Param, Query } from '@nestjs/common';
import { ReportsService } from './reports.service';

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('daily-summary')
  getDailySummary(@Query('month') month?: string) {
    return this.reportsService.getDailySummary(month);
  }

  @Get('day-details/:date')
  getDayDetails(@Param('date') date: string) {
    return this.reportsService.getDayDetails(date);
  }
}
