import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class StatusPenyewaanService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.statusPenyewaan.findMany({
      orderBy: { urutanProses: 'asc' },
    });
  }
}
