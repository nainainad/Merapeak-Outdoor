// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

// Controllers & Services
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Modules
import { PrismaModule } from './prisma/prisma.module';
import { CustomerModule } from './customer/customer.module';
import { AuthModule } from './auth/auth.module';
import { AlatCampingModule } from './alat-camping/alat-camping.module';
import { KategoriAlatModule } from './kategori-alat/kategori-alat.module';
import { PenyewaanModule } from './penyewaan/penyewaan.module';
import { StatusPenyewaanModule } from './status-penyewaan/status-penyewaan.module';
import { AdminModule } from './admin/admin.module';
import { AutoCancelModule } from './auto-cancel/auto-cancel.module';
import { StatusLogModule } from './status-log/status-log.module';
import { EmailModule } from './email/email.module';

// Services
import { PrismaService } from './prisma/prisma.service';
import { AutoCancelService } from './auto-cancel/auto-cancel.service';
import { StatusLogService } from './status-log/status-log.service';
import { EmailService } from './email/email.service';

// Schedule
import { ScheduleModule } from '@nestjs/schedule';
import { NotifikasiModule } from './notifikasi/notifikasi.module';

@Module({
  imports: [
    // Environment configuration
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Serve static files untuk uploads
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'uploads'),
      serveRoot: '/uploads',
      exclude: ['/api*'], // biar API tidak konflik
    }),

    // Schedule
    ScheduleModule.forRoot(),

    // Application modules
    PrismaModule,
    CustomerModule,
    AuthModule,
    AlatCampingModule,
    KategoriAlatModule,
    PenyewaanModule,
    StatusPenyewaanModule,
    AdminModule,
    AutoCancelModule,
    StatusLogModule,
    EmailModule,
    NotifikasiModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    PrismaService,
    AutoCancelService,
    StatusLogService,
    EmailService,
  ],
  exports: [PrismaService, EmailService],
})
export class AppModule {}
