import { Module } from '@nestjs/common';
import { KategoriAlatService } from './kategori-alat.service';
import { KategoriAlatController } from './kategori-alat.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [KategoriAlatController],
  providers: [KategoriAlatService],
  exports: [KategoriAlatService],
})
export class KategoriAlatModule {}
