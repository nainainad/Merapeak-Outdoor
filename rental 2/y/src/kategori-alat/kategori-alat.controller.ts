/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
// src/kategori-alat/kategori-alat.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  ParseIntPipe,
  UseGuards, 
  UnauthorizedException, 
  Req, 
} from '@nestjs/common';
import { KategoriAlatService } from './kategori-alat.service';
import { CreateKategoriAlatDto } from './dto/create-kategori-alat.dto';
import { UpdateKategoriAlatDto } from './dto/update-kategori-alat.dto';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport'; 

@ApiTags('Kategori Alat')
@Controller('kategori-alat')
export class KategoriAlatController {
  constructor(private readonly kategoriAlatService: KategoriAlatService) {}

  // Public endpoint untuk frontend - Menampilkan semua kategori
  @Get()
  findAll() {
    return this.kategoriAlatService.findAll();
  }

  // Public endpoint untuk frontend - Detail kategori
  @Get(':kategoriAlatId')
  findOne(
    @Param('kategoriAlatId', ParseIntPipe) kategoriAlatId: number,
  ) {
    return this.kategoriAlatService.findOne(kategoriAlatId);
  }

  // Admin-only endpoints
  @ApiBearerAuth('access-token')
  @Post()
  @UseGuards(AuthGuard('jwt'))
  create(@Req() req: any, @Body() dto: CreateKategoriAlatDto) {
    if (req.user.role !== 'admin') {
      throw new UnauthorizedException(
        'Hanya admin yang bisa membuat kategori alat.',
      );
    }
    return this.kategoriAlatService.create(dto);
  }

  @ApiBearerAuth('access-token')
  @Put(':kategoriAlatId')
  @UseGuards(AuthGuard('jwt'))
  update(
    @Req() req: any,
    @Param('kategoriAlatId', ParseIntPipe) kategoriAlatId: number,
    @Body() dto: UpdateKategoriAlatDto,
  ) {
    if (req.user.role !== 'admin') {
      throw new UnauthorizedException(
        'Hanya admin yang bisa memperbarui kategori alat.',
      );
    }
    return this.kategoriAlatService.update(kategoriAlatId, dto);
  }

  @ApiBearerAuth('access-token')
  @Delete(':kategoriAlatId')
  @UseGuards(AuthGuard('jwt'))
  remove(
    @Req() req: any,
    @Param('kategoriAlatId', ParseIntPipe) kategoriAlatId: number,
  ) {
    if (req.user.role !== 'admin') {
      throw new UnauthorizedException(
        'Hanya admin yang bisa menghapus kategori alat.',
      );
    }
    return this.kategoriAlatService.remove(kategoriAlatId);
  }
}