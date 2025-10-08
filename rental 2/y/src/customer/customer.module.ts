// src/customer/customer.module.ts

import { Module, forwardRef } from '@nestjs/common'; // Tambahkan forwardRef
import { CustomerService } from './customer.service';
import { CustomerController } from './customer.controller';
import { PrismaService } from 'src/prisma/prisma.service';
// Jika CustomerModule mengimpor PenyewaanModule, tambahkan forwardRef di sini
// import { PenyewaanModule } from 'src/penyewaan/penyewaan.module'; 

@Module({
  imports: [/* forwardRef(() => PenyewaanModule) */],
  controllers: [CustomerController],
  providers: [CustomerService, PrismaService],
  exports: [CustomerService], // Penting untuk digunakan oleh PenyewaanModule
})
export class CustomerModule {}