import { Module } from '@nestjs/common';
import { StatusLogService } from './status-log.service';
import { StatusLogController } from './status-log.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [StatusLogController],
  providers: [StatusLogService],
  exports: [StatusLogService],
})
export class StatusLogModule {}
