import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateHolidayDto } from './dto/create-holiday.dto';

@Injectable()
export class HolidaysService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateHolidayDto) {
    const normalizedName = dto.name.trim();

    const existing = await this.prisma.holiday.findUnique({
      where: {
        date_name: {
          date: dto.date,
          name: normalizedName,
        },
      },
    });

    if (existing) {
      throw new BadRequestException(
        'Já existe um feriado com esse nome nessa data.',
      );
    }

    return this.prisma.holiday.create({
      data: {
        date: dto.date,
        name: normalizedName,
        type: dto.type,
        description: dto.description?.trim() || null,
      },
    });
  }

  async findAll() {
    return this.prisma.holiday.findMany({
      orderBy: [{ date: 'asc' }, { name: 'asc' }],
    });
  }

  async remove(id: string) {
    const holiday = await this.prisma.holiday.findUnique({
      where: { id },
    });

    if (!holiday) {
      throw new NotFoundException('Feriado não encontrado.');
    }

    await this.prisma.holiday.delete({
      where: { id },
    });

    return { success: true };
  }
}
