import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AutoCancelService {
  constructor(private prisma: PrismaService) {}

  // jalan tiap 1 menit
  @Cron(CronExpression.EVERY_MINUTE)
  async handleAutoCancel() {
    const now = new Date();

    const expiredOrders = await this.prisma.penyewaan.findMany({
      where: {
        statusId: 1, // 1 = pending
        jamAmbilBarang: {
          lt: new Date(now.getTime() - 2 * 60 * 60 * 1000), // lewat 2 jam
        },
      },
    });

    for (const order of expiredOrders) {
      await this.prisma.penyewaan.update({
        where: { penyewaanId: order.penyewaanId },
        data: { statusId: 5 }, // 5 = batal otomatis
      });
    }

    if (expiredOrders.length > 0) {
      console.log(
        `Auto-cancel ${expiredOrders.length} orders (toleransi 2 jam)`,
      );
    }
  }
}
