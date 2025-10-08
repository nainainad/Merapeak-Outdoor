import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StatusLogService {
  constructor(private prisma: PrismaService) {}
  async createLog(penyewaanId: number, newStatus: string, adminEmail: string) {
    // bikin waktu lokal WIB
    const now = new Date();
    const jakartaTime = new Date(now.getTime() + 7 * 60 * 60 * 1000);

    return this.prisma.statusLog.create({
      data: {
        penyewaanId,
        status: newStatus,
        changedBy: adminEmail,
        createdAt: jakartaTime, // sekarang sudah ada variabelnya
      },
    });
  }

  async findLogsByPenyewaan(penyewaanId: number) {
    return this.prisma.statusLog.findMany({
      where: { penyewaanId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
