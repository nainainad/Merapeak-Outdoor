import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MinLength,
} from 'class-validator';

export class CreateCustomerDto {
  @ApiProperty({ example: 'Budi Santoso' })
  @IsNotEmpty({ message: 'Nama tidak boleh kosong' })
  @Matches(/^[a-zA-Z\s]+$/, { message: 'Nama hanya boleh huruf dan spasi' })
  nama: string;

  @ApiProperty({ example: 'budi@example.com', required: false })
  @IsOptional()
  @IsEmail({}, { message: 'Format email tidak valid' })
  email?: string;

  @ApiProperty({ example: '08123456789' })
  @IsNotEmpty({ message: 'Nomor HP wajib diisi' })
  @Matches(/^08\d{8,11}$/, {
    message: 'Nomor HP harus dimulai dengan 08 dan panjang valid',
  })
  noHp: string;

  @ApiProperty({ example: 'Jl. Melati No. 88, Bandung', required: false })
  @IsOptional()
  @IsString()
  @MinLength(10, { message: 'Alamat terlalu pendek' })
  alamat?: string;

  @IsOptional()
  processedByAdmin?: boolean;
}
