import { Module } from '@nestjs/common';
import { AutoCancelService } from './auto-cancel.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [AutoCancelService],
  exports: [AutoCancelService],
})
export class AutoCancelModule {}
