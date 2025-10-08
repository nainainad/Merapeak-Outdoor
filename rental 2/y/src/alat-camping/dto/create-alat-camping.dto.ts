import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';
import { Type, Transform } from 'class-transformer';

export class CreateAlatCampingDto {
  @ApiProperty({
    description: 'Nama alat camping',
    example: 'Tenda Kapasitas 4 Orang',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nama: string;

  @ApiProperty({
    description: 'Deskripsi detail alat camping',
    example: 'Tenda dome kapasitas 4 orang, tahan air, cocok untuk hiking.',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  deskripsi: string;

  @ApiProperty({
    description: 'Jumlah stok alat yang tersedia',
    example: 10,
  })
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  @Type(() => Number)
  stok: number;

  @ApiProperty({
    description: 'Harga sewa per hari (dalam Rupiah)',
    example: 50000,
  })
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  @Type(() => Number)
  hargaSewaPerHari: number;

  @ApiProperty({
    description: 'Status ketersediaan alat (true = tersedia)',
    example: true,
  })
  @Transform(({ value }) => {
    // Mengubah nilai string 'true', '1', atau 1 menjadi true, selain itu false.
    if (value === true || value === 'true' || value === 1 || value === '1') {
      return true;
    }
    return false;
  })
  @IsBoolean()
  status: boolean;

  @ApiProperty({
    description: 'ID dari kategori alat (relasi)',
    example: 2,
  })
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  @Type(() => Number)
  kategoriId: number;

  @IsOptional()
  imageUrl?: string;
}
