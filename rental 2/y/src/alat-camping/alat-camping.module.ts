import { Module } from '@nestjs/common';
import { AlatCampingService } from './alat-camping.service';
import { AlatCampingController } from './alat-camping.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { NotifikasiModule } from 'src/notifikasi/notifikasi.module';

@Module({
  imports: [PrismaModule, NotifikasiModule],
  controllers: [AlatCampingController],
  providers: [AlatCampingService],
  exports: [AlatCampingService],
})
export class AlatCampingModule {}
