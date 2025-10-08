import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  UseGuards,
  Req,
  ParseIntPipe,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { RolesGuard } from './roles.guard';
import { Roles } from './roles.decorator';
import { Request } from 'express';

// Import DTOs
import { RegisterAdminDto } from './dto/register-admin.dto';
import { LoginAdminDto } from './dto/login-admin.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UpdateStatusPenyewaanDto } from '../status-penyewaan/dto/update-status-penyewaan.dto';

@ApiTags('Admin')
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  // --- Endpoint Otentikasi Admin (publik, tidak memerlukan token) ---
  @Post('register')
  register(@Body() dto: RegisterAdminDto) {
    return this.adminService.register(dto);
  }

  @Post('login')
  login(@Body() dto: LoginAdminDto) {
    return this.adminService.login(dto);
  }

  // --- Endpoint untuk Cek Profil Admin ---
  @ApiBearerAuth('access-token')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Get('profile')
  async getProfile(@Req() req: Request) {
    const adminId = (req.user as any).userId; // ambil adminId dari JWT
    return this.adminService.findProfile(adminId);
  }

  // --- Endpoint untuk Update Profil Admin ---
  @ApiBearerAuth('access-token')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Patch('profile')
  async updateProfile(@Req() req: Request, @Body() dto: UpdateProfileDto) {
    const adminId = (req.user as any).userId; // ambil adminId dari JWT
    return this.adminService.updateProfile(adminId, dto);
  }

  // --- Endpoint untuk Laporan ---
  @ApiBearerAuth('access-token')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Get('reports')
  getReports() {
    return this.adminService.getReports();
  }

  // --- Endpoint untuk Dashboard Stats ---
  @ApiBearerAuth('access-token')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Get('dashboard-stats')
  getDashboardStats() {
    return this.adminService.getDashboardStats();
  }

  // --- Endpoint untuk Produk Terlaris ---
  @ApiBearerAuth('access-token')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Get('best-sellers')
  async getBestSellerProducts() {
    return this.adminService.getBestSellerProducts();
  }

  // --- Endpoint untuk Mengelola Penyewaan ---
  @ApiBearerAuth('access-token')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Patch('penyewaan/status/:penyewaanId')
  updatePenyewaanStatus(
    @Req() req: Request,
    @Param('penyewaanId', ParseIntPipe) penyewaanId: number,
    @Body() dto: UpdateStatusPenyewaanDto,
  ) {
    const adminEmail = (req.user as any).email;
    return this.adminService.updateStatusPenyewaan(
      penyewaanId,
      dto,
      adminEmail,
    );
  }
}
