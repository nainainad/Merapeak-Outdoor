/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable prettier/prettier */
// src/admin/admin.module.ts

import { Module } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { AlatCampingModule } from '../alat-camping/alat-camping.module';
import { CustomerModule } from '../customer/customer.module';
import { KategoriAlatModule } from '../kategori-alat/kategori-alat.module';
import { PenyewaanModule } from '../penyewaan/penyewaan.module'; // Tambahkan ini

@Module({
  imports: [
    PrismaModule,
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '1d' },
      }),
    }),
    AlatCampingModule,
    CustomerModule,
    KategoriAlatModule,
    PenyewaanModule, // Tambahkan di sini
  ],
  controllers: [AdminController],
  providers: [AdminService],
  exports: [AdminService],
})
export class AdminModule {}
