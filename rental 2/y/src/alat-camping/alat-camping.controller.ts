/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  ParseIntPipe,
  UploadedFile,
  UseInterceptors,
  UseGuards,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { AlatCampingService } from './alat-camping.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { CreateAlatCampingDto } from './dto/create-alat-camping.dto';
import { UpdateAlatCampingDto } from './dto/update-alat-camping.dto';
import {
  ApiTags,
  ApiBearerAuth,
  ApiConsumes,
  ApiBody,
  ApiQuery,
} from '@nestjs/swagger';
import { PrismaService } from 'src/prisma/prisma.service';
import * as fs from 'fs';
import * as path from 'path';
import { NotFoundException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/admin/roles.guard';
import { Roles } from 'src/admin/roles.decorator';

@ApiTags('Alat Camping')
@Controller('alat-camping')
export class AlatCampingController {
  constructor(
    private readonly alatCampingService: AlatCampingService,
    private readonly prisma: PrismaService,
  ) {}

  // Public endpoints untuk frontend - Tidak perlu otentikasi
  @Get()
  findAll() {
    return this.alatCampingService.findAll();
  }

  @Get('search')
  @ApiQuery({
    name: 'nama',
    required: true,
    type: String,
    description: 'Cari alat berdasarkan nama',
  })
  findAlatByName(@Query('nama') nama: string) {
    return this.alatCampingService.findAlatByName(nama);
  }

  @Get(':alatCampingId')
  findOne(@Param('alatCampingId', ParseIntPipe) alatCampingId: number) {
    return this.alatCampingService.findOne(alatCampingId);
  }

  // Admin-only endpoints - Memerlukan otentikasi
  @ApiBearerAuth('access-token')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const filename = `${Date.now()}-${file.originalname}`;
          cb(null, filename);
        },
      }),
    }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        nama: { type: 'string' },
        hargaSewaPerHari: { type: 'number' },
        stok: { type: 'number' },
        deskripsi: { type: 'string' },
        kategoriId: { type: 'number' },
        status: { type: 'boolean' },
        file: {
          type: 'string',
          format: 'binary',
        },
      },
      required: [
        'nama',
        'hargaSewaPerHari',
        'stok',
        'deskripsi',
        'kategoriId',
        'status',
        'file',
      ],
    },
  })
  @UsePipes(new ValidationPipe({ transform: true }))
  async create(
    @Body() createDto: CreateAlatCampingDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (file) {
      (createDto as any).imageUrl = file.filename;
    }
    return this.alatCampingService.create(createDto);
  }

  @ApiBearerAuth('access-token')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Patch(':alatCampingId')
  update(
    @Param('alatCampingId', ParseIntPipe) alatCampingId: number,
    @Body() updateDto: UpdateAlatCampingDto,
  ) {
    return this.alatCampingService.update(alatCampingId, updateDto);
  }

  @ApiBearerAuth('access-token')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Patch('upload_gambar/:alatCampingId')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const filename = `${Date.now()}-${file.originalname}`;
          cb(null, filename);
        },
      }),
    }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  async updateImage(
    @Param('alatCampingId', ParseIntPipe) alatCampingId: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const alat = await this.prisma.alatCamping.findUnique({
      where: { alatCampingId: alatCampingId },
    });

    if (!alat) {
      throw new NotFoundException('Alat tidak ditemukan');
    }

    if (alat.imageUrl) {
      const filePath = path.join(
        __dirname,
        '..',
        '..',
        'uploads',
        alat.imageUrl,
      );
      try {
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      } catch (err) {
        console.error('Gagal menghapus file lama:', err);
      }
    }

    const updated = await this.prisma.alatCamping.update({
      where: { alatCampingId: alatCampingId },
      data: {
        imageUrl: file.filename,
      },
    });

    return {
      message: 'Gambar berhasil diperbarui!',
      data: updated,
    };
  }

  @ApiBearerAuth('access-token')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Delete(':alatCampingId')
  remove(@Param('alatCampingId', ParseIntPipe) alatCampingId: number) {
    return this.alatCampingService.remove(alatCampingId);
  }

  @ApiBearerAuth('access-token')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Delete('hapus_gambar/:alatCampingId')
  async deleteImage(
    @Param('alatCampingId', ParseIntPipe) alatCampingId: number,
  ) {
    const alat = await this.prisma.alatCamping.findUnique({
      where: { alatCampingId: alatCampingId },
    });

    if (!alat || typeof alat.imageUrl !== 'string') {
      throw new NotFoundException('Data atau gambar tidak ditemukan');
    }

    const filePath = path.join(__dirname, '..', '..', 'uploads', alat.imageUrl);

    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch (err) {
      console.error('Gagal menghapus file:', err);
    }

    const updated = await this.prisma.alatCamping.update({
      where: { alatCampingId: alatCampingId },
      data: { imageUrl: null },
    });

    return {
      message: 'Gambar berhasil dihapus!',
      data: updated,
    };
  }
}