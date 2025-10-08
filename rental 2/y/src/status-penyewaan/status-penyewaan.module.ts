import { Module } from '@nestjs/common';
import { StatusPenyewaanService } from './status-penyewaan.service';
import { StatusPenyewaanController } from './status-penyewaan.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [StatusPenyewaanController],
  providers: [StatusPenyewaanService],
})
export class StatusPenyewaanModule {}
