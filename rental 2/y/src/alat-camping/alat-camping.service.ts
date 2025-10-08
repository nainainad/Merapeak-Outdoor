import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAlatCampingDto } from './dto/create-alat-camping.dto';
import { UpdateAlatCampingDto } from './dto/update-alat-camping.dto';
import { AlatCamping } from '@prisma/client';
import { NotifikasiService } from 'src/notifikasi/notifikasi.service';

@Injectable()
export class AlatCampingService {
  constructor(
    private prisma: PrismaService,
    private notifikasiService: NotifikasiService,
  ) {}

  async create(dto: CreateAlatCampingDto): Promise<AlatCamping> {
    const alatCamping = await this.prisma.alatCamping.create({
      data: dto,
    });

    // Create notification if stock is 0
    if (dto.stok === 0) {
      await this.notifikasiService.create(
        `Stok alat camping "${dto.nama}" habis!`,
        1, // adminId, TODO: get from current admin
      );
    }

    return alatCamping;
  }

  async updateImage(alatCampingId: number, imageUrl: string) {
    return this.prisma.alatCamping.update({
      where: { alatCampingId },
      data: { imageUrl },
    });
  }

  findAll() {
    return this.prisma.alatCamping.findMany({
      include: { kategori: true },
    });
  }

  findOne(alatCampingId: number) {
    return this.prisma.alatCamping.findUnique({
      where: { alatCampingId },
      include: { kategori: true },
    });
  }

  async update(alatCampingId: number, dto: UpdateAlatCampingDto) {
    const alat = await this.prisma.alatCamping.findUnique({
      where: { alatCampingId },
    });
    if (!alat) throw new NotFoundException('Alat tidak ditemukan');

    const updatedAlat = await this.prisma.alatCamping.update({
      where: { alatCampingId },
      data: dto,
    });

    // Create notification if stock becomes 0
    if (dto.stok === 0 && alat.stok > 0) {
      await this.notifikasiService.create(
        `Stok alat camping "${alat.nama}" habis!`,
        1, // adminId, TODO: get from current admin
      );
    }

    return updatedAlat;
  }

  async remove(alatCampingId: number) {
    const alat = await this.prisma.alatCamping.findUnique({
      where: { alatCampingId },
    });
    if (!alat) throw new NotFoundException('Alat tidak ditemukan');

    return this.prisma.alatCamping.delete({ where: { alatCampingId } });
  }

  // Metode baru untuk mencari alat camping berdasarkan nama
  async findAlatByName(nama: string) {
    return this.prisma.alatCamping.findMany({
      where: {
        nama: {
          contains: nama,
          mode: 'insensitive', // Untuk pencarian case-insensitive
        },
      },
      include: { kategori: true },
    });
  }
}
