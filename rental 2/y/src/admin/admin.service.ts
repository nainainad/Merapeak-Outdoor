import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { RegisterAdminDto } from './dto/register-admin.dto';
import { LoginAdminDto } from './dto/login-admin.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { CreateAlatCampingDto } from '../alat-camping/dto/create-alat-camping.dto';
import { UpdateAlatCampingDto } from '../alat-camping/dto/update-alat-camping.dto';
import { CreateKategoriAlatDto } from '../kategori-alat/dto/create-kategori-alat.dto';
import { UpdateKategoriAlatDto } from '../kategori-alat/dto/update-kategori-alat.dto';
import { UpdateStatusPenyewaanDto } from '../status-penyewaan/dto/update-status-penyewaan.dto';
import { AlatCampingService } from '../alat-camping/alat-camping.service';
import { CustomerService } from '../customer/customer.service';
import { KategoriAlatService } from '../kategori-alat/kategori-alat.service';
import { PenyewaanService } from '../penyewaan/penyewaan.service';

@Injectable()
export class AdminService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private readonly alatCampingService: AlatCampingService,
    private readonly customerService: CustomerService,
    private readonly kategoriAlatService: KategoriAlatService,
    private readonly penyewaanService: PenyewaanService,
  ) {}

  // --- Metode untuk Otentikasi Admin ---
  async register(dto: RegisterAdminDto) {
    const existingAdmin = await this.prisma.admin.findUnique({
      where: { email: dto.email },
    });
    if (existingAdmin) {
      throw new BadRequestException('Email sudah terdaftar.');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    await this.prisma.admin.create({
      data: {
        nama: dto.nama,
        email: dto.email,
        password: hashedPassword,
      },
    });

    return { message: 'Admin berhasil didaftarkan.' };
  }

  async login(dto: LoginAdminDto) {
    const admin = await this.prisma.admin.findUnique({
      where: { email: dto.email },
    });

    if (!admin || admin.role !== 'admin') {
      throw new UnauthorizedException('Kredensial tidak valid.');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, admin.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Kredensial tidak valid.');
    }

    const payload = {
      sub: admin.adminId,
      email: admin.email,
      role: admin.role,
    };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async findProfile(adminId: number) {
    const admin = await this.prisma.admin.findUnique({
      where: { adminId },
      select: {
        adminId: true,
        nama: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        gender: true,
        address: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!admin) {
      throw new NotFoundException('Profil admin tidak ditemukan.');
    }

    return admin;
  }

  async updateProfile(adminId: number, dto: UpdateProfileDto) {
    const admin = await this.prisma.admin.findUnique({
      where: { adminId },
    });

    if (!admin) {
      throw new NotFoundException('Profil admin tidak ditemukan.');
    }

    const updatedAdmin = await this.prisma.admin.update({
      where: { adminId },
      data: {
        firstName: dto.firstName,
        lastName: dto.lastName,
        email: dto.email,
        phone: dto.phone,
        gender: dto.gender,
        address: dto.address,
      },
      select: {
        adminId: true,
        nama: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        gender: true,
        address: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return updatedAdmin;
  }

  // --- Metode untuk Mengelola Kategori Alat ---
  createKategori(dto: CreateKategoriAlatDto) {
    return this.kategoriAlatService.create(dto);
  }

  findAllKategori() {
    return this.kategoriAlatService.findAll();
  }

  findOneKategori(kategoriId: number) {
    return this.kategoriAlatService.findOne(kategoriId);
  }

  updateKategori(kategoriId: number, dto: UpdateKategoriAlatDto) {
    return this.kategoriAlatService.update(kategoriId, dto);
  }

  removeKategori(kategoriId: number) {
    return this.kategoriAlatService.remove(kategoriId);
  }

  // --- Metode untuk Mengelola Alat Camping ---
  createAlat(dto: CreateAlatCampingDto) {
    return this.alatCampingService.create(dto);
  }

  findAllAlat() {
    return this.alatCampingService.findAll();
  }

  findOneAlat(alatId: number) {
    return this.alatCampingService.findOne(alatId);
  }

  updateAlat(alatId: number, dto: UpdateAlatCampingDto) {
    return this.alatCampingService.update(alatId, dto);
  }

  removeAlat(alatId: number) {
    return this.alatCampingService.remove(alatId);
  }

  // --- Metode untuk Mengelola Customer ---
  findAllCustomers() {
    return this.customerService.findAll();
  }

  removeCustomer(customerId: number) {
    return this.customerService.remove(customerId);
  }

  // --- Metode untuk Mengelola Penyewaan ---
  findAllPenyewaan() {
    return this.penyewaanService.findAll();
  }

  findOnePenyewaan(penyewaanId: number) {
    return this.penyewaanService.findOne(penyewaanId);
  }

  updateStatusPenyewaan(
    penyewaanId: number,
    dto: UpdateStatusPenyewaanDto,
    adminEmail: string,
  ) {
    return this.penyewaanService.updateStatus(penyewaanId, dto, adminEmail);
  }

  removePenyewaan(penyewaanId: number) {
    return this.penyewaanService.remove(penyewaanId);
  }

  // --- Metode BARU untuk Laporan ---
  getReports() {
    return this.penyewaanService.getReports();
  }

  // --- Metode untuk Dashboard Stats ---
  async getDashboardStats() {
    // Total Products (all products, available or not)
    const totalProducts = await this.prisma.alatCamping.count();

    // Active Rentals (status 'disewa' or 'dipinjam', not 'dibatalkan' or 'selesai')
    // Anda perlu menyesuaikan status ini dengan enum atau string status yang Anda gunakan di database
    const activeRentals = await this.prisma.penyewaan.count({
      where: {
        statusId: 2,
      },
    });

    // Total Customers (who have successfully rented, not cancelled by admin)
    // Asumsi: Customer yang menyewa tercatat di tabel 'penyewaan' dan statusnya bukan 'dibatalkan'
    const totalCustomers = await this.prisma.customer.count();

    // Pending Orders (status 'pending' or 'menunggu_pembayaran')
    const pendingOrders = await this.prisma.penyewaan.count({
      where: {
        statusId: 1,
      },
    });

    // Total Orders (all orders regardless of status)
    const totalOrders = await this.prisma.penyewaan.count();

    return {
      totalProducts,
      activeRentals,
      totalCustomers,
      pendingOrders,
      totalOrders,
    };
  }

  async getBestSellerProducts() {
    const bestSellersRaw = await this.prisma.detailSewa.groupBy({
      by: ['alatCampingId'],
      _count: {
        alatCampingId: true,
      },
      orderBy: {
        _count: {
          alatCampingId: 'desc',
        },
      },
      take: 3,
    });

    const productIds = bestSellersRaw.map((item) => item.alatCampingId);
    const productsDetails = await this.prisma.alatCamping.findMany({
      where: {
        alatCampingId: {
          in: productIds,
        },
      },
      select: {
        alatCampingId: true,
        nama: true,
        imageUrl: true,
      },
    });

    const result = bestSellersRaw.map((bs) => {
      const product = productsDetails.find(
        (p) => p.alatCampingId === bs.alatCampingId,
      );
      return {
        id: product?.alatCampingId,
        name: product?.nama || 'Unknown Product',
        sales: bs._count.alatCampingId,
        image: product?.imageUrl || '📦',
      };
    });

    result.sort((a, b) => b.sales - a.sales);
    return result;
  }
}
