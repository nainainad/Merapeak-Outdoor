import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotifikasiService {
  constructor(private prisma: PrismaService) {}

  async findAll(adminId: number) {
    return this.prisma.notifikasi.findMany({
      where: { adminId },
      orderBy: { createdAt: 'desc' },
      include: {
        penyewaan: {
          include: {
            customer: true,
            status: true,
          },
        },
      },
    });
  }

  async markAsRead(id: number) {
    return this.prisma.notifikasi.update({
      where: { id },
      data: { dibaca: true },
    });
  }

  async countUnread(adminId: number) {
    return this.prisma.notifikasi.count({
      where: {
        adminId,
        dibaca: false,
      },
    });
  }

  async create(pesan: string, adminId: number, penyewaanId?: number) {
    return this.prisma.notifikasi.create({
      data: {
        pesan,
        adminId,
        penyewaanId,
      },
    });
  }
}
