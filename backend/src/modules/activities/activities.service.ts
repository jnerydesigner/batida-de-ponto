import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Activity } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { ActivityPeriod } from '../../shared/enums/activity-period.enum';
import {
  calculateDurationMinutes,
  toMinutes,
} from '../../shared/utils/time.utils';
import { CreateActivityDto } from './dto/create-activity.dto';
import { UpdateActivityDto } from './dto/update-activity.dto';

@Injectable()
export class ActivitiesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateActivityDto) {
    this.validateActivity(dto);
    await this.ensureNoOverlap(dto);

    return this.prisma.activity.create({
      data: {
        date: dto.date,
        startTime: dto.startTime,
        endTime: dto.endTime,
        period: dto.period,
        description: dto.description.trim(),
        durationMinutes: calculateDurationMinutes(dto.startTime, dto.endTime),
      },
    });
  }

  async findByDate(date: string) {
    return this.prisma.activity.findMany({
      where: { date },
      orderBy: { startTime: 'asc' },
    });
  }

  async update(id: string, dto: UpdateActivityDto) {
    const current = await this.prisma.activity.findUnique({
      where: { id },
    });

    if (!current) {
      throw new NotFoundException('Atividade não encontrada.');
    }

    const merged: CreateActivityDto = {
      date: dto.date ?? current.date,
      startTime: dto.startTime ?? current.startTime,
      endTime: dto.endTime ?? current.endTime,
      period:
        dto.period ??
        (current.period as ActivityPeriod) ??
        ActivityPeriod.MORNING,
      description: dto.description ?? current.description,
    };

    this.validateActivity(merged);
    await this.ensureNoOverlap(merged, id);

    return this.prisma.activity.update({
      where: { id },
      data: {
        ...merged,
        description: merged.description.trim(),
        durationMinutes: calculateDurationMinutes(
          merged.startTime,
          merged.endTime,
        ),
      },
    });
  }

  async remove(id: string) {
    const current = await this.prisma.activity.findUnique({
      where: { id },
    });

    if (!current) {
      throw new NotFoundException('Atividade não encontrada.');
    }

    await this.prisma.activity.delete({
      where: { id },
    });

    return { success: true };
  }

  private validateActivity(dto: CreateActivityDto) {
    if (!dto.description.trim()) {
      throw new BadRequestException('A descrição da atividade é obrigatória.');
    }

    if (toMinutes(dto.endTime) <= toMinutes(dto.startTime)) {
      throw new BadRequestException(
        'A hora de saída deve ser maior que a hora de entrada.',
      );
    }

    if (
      dto.period === ActivityPeriod.MORNING &&
      toMinutes(dto.startTime) >= 13 * 60
    ) {
      throw new BadRequestException(
        'Atividades marcadas como manhã devem começar antes de 13:00.',
      );
    }

    if (
      dto.period === ActivityPeriod.AFTERNOON &&
      toMinutes(dto.startTime) < 13 * 60
    ) {
      throw new BadRequestException(
        'Atividades marcadas como tarde devem começar a partir de 13:00.',
      );
    }
  }

  private async ensureNoOverlap(dto: CreateActivityDto, ignoredId?: string) {
    const activities = await this.prisma.activity.findMany({
      where: { date: dto.date },
    });

    const start = toMinutes(dto.startTime);
    const end = toMinutes(dto.endTime);

    const hasConflict = activities.some((activity: Activity) => {
      if (activity.id === ignoredId) {
        return false;
      }

      const existingStart = toMinutes(activity.startTime);
      const existingEnd = toMinutes(activity.endTime);
      return start < existingEnd && end > existingStart;
    });

    if (hasConflict) {
      throw new BadRequestException(
        'Existe sobreposição de horários para essa data.',
      );
    }
  }
}
