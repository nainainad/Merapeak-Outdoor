import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, IsDateString, IsArray, ValidateNested, IsNotEmpty, IsEmail, Matches } from 'class-validator';
import { Type } from 'class-transformer';
import { UpdateStatusPenyewaanDto } from '../../status-penyewaan/dto/update-status-penyewaan.dto';

class DetailSewaUpdateItem {
  @ApiProperty({ example: 1, description: 'ID Alat Camping' })
  @IsInt()
  alatCampingId: number;

  @ApiProperty({ example: 2, description: 'Jumlah alat yang disewa' })
  @IsInt()
  jumlah: number;
}

export class UpdatePenyewaanDto extends PartialType(UpdateStatusPenyewaanDto) {
  // Customer info
  @ApiProperty({ example: 'Budi Santoso' })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  nama?: string;

  @ApiProperty({ example: '08123456789' })
  @IsOptional()
  @IsString()
  @Matches(/^08\d{8,11}$/, { message: 'Nomor HP tidak valid' })
  noHp?: string;

  @ApiProperty({ example: 'budi@example.com', required: false })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ example: 'Jl. Melati No. 88', required: false })
  @IsOptional()
  @IsString()
  alamat?: string;

  // Rental info
  @ApiProperty({ example: '2025-07-23', description: 'Tanggal mulai penyewaan (format YYYY-MM-DD)', required: false })
  @IsOptional()
  @IsDateString()
  tanggalAmbil?: string;

  @ApiProperty({ example: '10:00', description: 'Jam pengambilan barang (format HH:MM)', required: false })
  @IsOptional()
  @IsString()
  jamAmbilBarang?: string;

  @ApiProperty({ example: 3, description: 'Durasi penyewaan dalam hari', required: false })
  @IsOptional()
  @IsInt()
  durasiPenyewaan?: number;

  @ApiProperty({ type: [DetailSewaUpdateItem], description: 'Daftar alat yang disewa dan jumlahnya', required: false })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DetailSewaUpdateItem)
  detailSewa?: DetailSewaUpdateItem[];

  @ApiProperty({ example: 0, description: 'Total biaya penyewaan', required: false })
  @IsOptional()
  @IsInt()
  totalBiaya?: number;

  @ApiProperty({ example: '2025-07-25T14:00:00.000Z', description: 'Tanggal aktual pengembalian (hanya untuk status completed)', required: false })
  @IsOptional()
  tanggalKembaliActual?: string;

  @ApiProperty({ example: 'ktp-photo.jpg', description: 'Filename of uploaded KTP photo', required: false })
  @IsOptional()
  @IsString()
  ktpPhotoUrl?: string;
}
