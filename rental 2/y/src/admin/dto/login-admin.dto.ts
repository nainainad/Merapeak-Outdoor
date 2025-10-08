/* eslint-disable prettier/prettier */
import { IsEmail, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginAdminDto {
  @ApiProperty({ example: 'Budi Santoso' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '' })
  @IsString()
  password: string;
}
