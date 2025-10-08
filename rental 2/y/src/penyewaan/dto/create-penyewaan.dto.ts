/* eslint-disable prettier/prettier */
// C:\Users\Asus\rental\y\src\penyewaan\dto\create-penyewaan.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsEmail,
  Matches,
  ValidateNested,
  IsBoolean,
  IsIn,
} from 'class-validator';
import { Type } from 'class-transformer';

class DetailSewaItem {
  @ApiProperty({ example: 1, description: 'ID Alat Camping' })
  @IsInt()
  alatCampingId: number;

  @ApiProperty({ example: 2, description: 'Jumlah alat yang disewa' })
  @IsInt()
  jumlah: number;
}

export class CreatePenyewaanDto {
  // --- Data Customer ---
  @ApiProperty({ example: 'Budi Santoso' })
  @IsNotEmpty({ message: 'Nama tidak boleh kosong' })
  nama: string;

  @ApiProperty({ example: '08123456789' })
  @IsNotEmpty({ message: 'Nomor HP wajib diisi' })
  @Matches(/^08\d{8,11}$/, { message: 'Nomor HP tidak valid' })
  noHp: string;

  @ApiProperty({ example: 'budi@example.com', required: false })
  @IsOptional()
  @IsEmail({}, { message: 'Format email tidak valid' })
  email?: string;

  @ApiProperty({ example: 'Jl. Melati No. 88', required: false })
  @IsOptional()
  alamat?: string;
  // --- End Data Customer ---

  @ApiProperty({
    example: '2025-07-23',
    description: 'Tanggal mulai penyewaan (format YYYY-MM-DD)',
  })
  @IsNotEmpty({ message: 'Tanggal ambil tidak boleh kosong' })
  tanggalAmbil: string;

  @ApiProperty({
    example: '10:00',
    description: 'Jam pengambilan barang (format HH:MM)',
  })
  @IsNotEmpty({ message: 'Jam ambil barang tidak boleh kosong' })
  jamAmbilBarang: string;

  @ApiProperty({
    example: 3,
    description: 'Durasi penyewaan dalam hari',
  })
  @IsInt()
  @IsIn([1, 2, 3], {
    message: 'Durasi penyewaan hanya bisa 1, 2, atau 3 hari',
  })
  durasiPenyewaan: number;

  @ApiProperty({
    example: true,
    description: 'Apakah diproses oleh admin',
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  processedByAdmin?: boolean;

  @ApiProperty({
    type: [DetailSewaItem],
    description: 'Daftar alat yang disewa dan jumlahnya',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DetailSewaItem)
  detailSewa: DetailSewaItem[];
}