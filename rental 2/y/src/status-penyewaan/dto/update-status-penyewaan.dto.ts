import { IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateStatusPenyewaanDto {
  @ApiProperty({ example: 2, description: 'ID dari status penyewaan baru' })
  @IsInt()
  statusId: number;
}
