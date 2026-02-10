import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateKaracsonyiajandekokDto } from './dto/create-karacsonyiajandekok.dto';
import { UpdateKaracsonyiajandekokDto } from './dto/update-karacsonyiajandekok.dto';

@Injectable()
export class KaracsonyiajandekokService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createDto: CreateKaracsonyiajandekokDto) {
    return this.prisma.karacsonyiAjandek.create({
      data: createDto,
    });
  }

  async findAll() {
    return this.prisma.karacsonyiAjandek.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.karacsonyiAjandek.findUnique({
      where: { id },
    });
  }

  async update(id: number, updateDto: UpdateKaracsonyiajandekokDto) {
    return this.prisma.karacsonyiAjandek.update({
      where: { id },
      data: updateDto,
    });
  }

  async remove(id: number) {
    return this.prisma.karacsonyiAjandek.delete({
      where: { id },
    });
  }
}
