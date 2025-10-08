import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Injectable()
export class CustomerService {
  constructor(private prisma: PrismaService) {}

  async findByNoHp(noHp: string) {
    const customer = await this.prisma.customer.findFirst({
      where: { noHp },
    });
    return customer;
  }

  async create(createCustomerDto: CreateCustomerDto) {
    const newCustomer = await this.prisma.customer.create({
      data: createCustomerDto,
    });
    return {
      message: 'Data pelanggan berhasil dibuat',
      data: newCustomer,
    };
  }

  findAll() {
    return this.prisma.customer.findMany({
      select: {
        customerId: true,
        nama: true,
        email: true,
        noHp: true,
        alamat: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async findOne(customerId: number) {
    const customer = await this.prisma.customer.findUnique({
      where: { customerId },
      select: {
        customerId: true,
        nama: true,
        email: true,
        noHp: true,
        alamat: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    if (!customer) {
      throw new NotFoundException('Customer tidak ditemukan');
    }
    return customer;
  }

  async update(customerId: number, updateCustomerDto: UpdateCustomerDto) {
    const customer = await this.prisma.customer.findUnique({
      where: { customerId },
    });
    if (!customer) {
      throw new NotFoundException('Customer tidak ditemukan');
    }
    return this.prisma.customer.update({
      where: { customerId },
      data: updateCustomerDto,
    });
  }

  async remove(customerId: number) {
    const customer = await this.prisma.customer.findUnique({
      where: { customerId },
    });
    if (!customer) {
      throw new NotFoundException('Customer tidak ditemukan');
    }
    return this.prisma.customer.delete({
      where: { customerId },
    });
  }

  // Metode baru untuk mencari pelanggan berdasarkan nama
  async findCustomersByName(nama: string) {
    return this.prisma.customer.findMany({
      where: {
        nama: {
          contains: nama,
          mode: 'insensitive', // Untuk pencarian case-insensitive
        },
      },
    });
  }
}
