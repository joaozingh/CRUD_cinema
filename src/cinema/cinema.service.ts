import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCinemaDto } from './dto/create-cinema.dto';
import { UpdateCinemaDto } from './dto/update-cinema.dto';

@Injectable()
export class CinemaService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateCinemaDto) {
    return this.prisma.cinema.create({ data: dto });
  }

  findAll() {
    return this.prisma.cinema.findMany({
      include: { salas: true, filmes: true, sessoes: true },
    });
  }

  findOne(id: number) {
    return this.prisma.cinema.findUnique({
      where: { id },
      include: { salas: true, filmes: true, sessoes: true },
    });
  }

  update(id: number, dto: UpdateCinemaDto) {
    return this.prisma.cinema.update({ where: { id }, data: dto });
  }

  remove(id: number) {
    return this.prisma.cinema.delete({ where: { id } });
  }
}