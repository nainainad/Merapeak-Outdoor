/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  ParseIntPipe,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { PenyewaanService } from './penyewaan.service';
import { CreatePenyewaanDto } from './dto/create-penyewaan.dto';
import { UpdateStatusPenyewaanDto } from '../status-penyewaan/dto/update-status-penyewaan.dto';
import { UpdatePenyewaanDto } from './dto/update-penyewaan.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/admin/roles.guard';
import { Roles } from 'src/admin/roles.decorator';
import { ApiTags, ApiBearerAuth, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { Request } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';

@ApiTags('Penyewaan')
@Controller('penyewaan')
export class PenyewaanController {
  constructor(private readonly penyewaanService: PenyewaanService) {}

  @Post()
  async create(@Body() createPenyewaanDto: CreatePenyewaanDto) {
    // Endpoint ini bersifat publik, bisa diakses tanpa token.
    return this.penyewaanService.create(createPenyewaanDto);
  }

  @ApiBearerAuth('access-token')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Get()
  findAll() {
    return this.penyewaanService.findAll();
  }

  @ApiBearerAuth('access-token')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Get(':penyewaanId')
  findOne(@Param('penyewaanId', ParseIntPipe) penyewaanId: number) {
    return this.penyewaanService.findOne(penyewaanId);
  }

  @ApiBearerAuth('access-token')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Patch(':penyewaanId/status')
  updateStatus(
    @Req() req: Request,
    @Param('penyewaanId', ParseIntPipe) penyewaanId: number,
    @Body() updateStatusPenyewaanDto: UpdateStatusPenyewaanDto,
  ) {
    const adminEmail = (req.user as any).email;
    return this.penyewaanService.updateStatus(
      penyewaanId,
      updateStatusPenyewaanDto,
      adminEmail,
    );
  }

  @ApiBearerAuth('access-token')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Patch(':penyewaanId')
  updateFull(
    @Req() req: Request,
    @Param('penyewaanId', ParseIntPipe) penyewaanId: number,
    @Body() updatePenyewaanDto: UpdatePenyewaanDto,
  ) {
    const adminEmail = (req.user as any).email;
    return this.penyewaanService.updateFull(
      penyewaanId,
      updatePenyewaanDto,
      adminEmail,
    );
  }

  @ApiBearerAuth('access-token')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Patch(':penyewaanId/upload-ktp')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const filename = `${Date.now()}-ktp-${file.originalname}`;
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
  async uploadKtpPhoto(
    @Param('penyewaanId', ParseIntPipe) penyewaanId: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.penyewaanService.uploadKtpPhoto(penyewaanId, file.filename);
  }

  @ApiBearerAuth('access-token')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Delete(':penyewaanId')
  remove(@Param('penyewaanId', ParseIntPipe) penyewaanId: number) {
    return this.penyewaanService.remove(penyewaanId);
  }
}
