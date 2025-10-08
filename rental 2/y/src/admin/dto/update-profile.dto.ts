// admin/dto/update-profile.dto.ts

import {
  IsString,
  IsOptional,
  IsEmail,
  IsEnum,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

// Definisikan gender untuk validasi
enum Gender {
  MALE = 'male',
  FEMALE = 'female',
}

export class UpdateProfileDto {
  @ApiProperty({
    description: 'First name of the admin',
    example: 'Jarrah',
    required: false,
  })
  @IsOptional()
  @IsString()
  firstName: string;

  @ApiProperty({
    description: 'Last name of the admin',
    example: 'Jafar',
    required: false,
  })
  @IsOptional()
  @IsString()
  lastName: string;

  @ApiProperty({
    description: 'Email address of the admin',
    example: 'jarrah.jafar@example.com',
    required: false,
  })
  @IsOptional()
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'Phone number of the admin',
    example: '+62089-2298',
    required: false,
  })
  @IsOptional()
  @IsString()
  phone: string;

  @ApiProperty({
    description: 'Gender of the admin',
    example: 'male',
    enum: Gender,
    required: false,
  })
  @IsOptional()
  @IsEnum(Gender)
  gender: Gender;

  @ApiProperty({
    description: 'Address of the admin',
    example: 'jl. MakananKucing no. 15 block IV, kecamatan Hewan',
    required: false,
  })
  @IsOptional()
  @IsString()
  address: string;
}