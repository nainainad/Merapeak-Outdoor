import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateKategoriAlatDto } from './dto/create-kategori-alat.dto';
import { UpdateKategoriAlatDto } from './dto/update-kategori-alat.dto';

@Injectable()
export class KategoriAlatService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateKategoriAlatDto) {
    return this.prisma.kategoriAlat.create({ data });
  }

  findAll() {
    return this.prisma.kategoriAlat.findMany();
  }

  findOne(kategoriAlatId: number) {
    return this.prisma.kategoriAlat.findUnique({ where: { kategoriAlatId } });
  }

  update(kategoriAlatId: number, data: UpdateKategoriAlatDto) {
    return this.prisma.kategoriAlat.update({
      where: { kategoriAlatId },
      data,
    });
  }

  async remove(kategoriAlatId: number) {
    const exist = await this.prisma.kategoriAlat.findUnique({
      where: { kategoriAlatId },
    });
    if (!exist) {
      throw new NotFoundException('Kategori tidak ditemukan');
    }
    return this.prisma.kategoriAlat.delete({ where: { kategoriAlatId } });
  }
}
