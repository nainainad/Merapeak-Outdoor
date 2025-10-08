import { Module, forwardRef } from '@nestjs/common';
import { PenyewaanService } from './penyewaan.service';
import { PenyewaanController } from './penyewaan.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import { CustomerModule } from 'src/customer/customer.module';
import { StatusLogModule } from 'src/status-log/status-log.module'; //
import { EmailService } from 'src/email/email.service';

@Module({
  imports: [forwardRef(() => CustomerModule), StatusLogModule],
  controllers: [PenyewaanController],
  providers: [PenyewaanService, PrismaService, EmailService],
  exports: [PenyewaanService],
})
export class PenyewaanModule {}
