import { PartialType } from '@nestjs/swagger';
import { CreateKategoriAlatDto } from './create-kategori-alat.dto';

export class UpdateKategoriAlatDto extends PartialType(CreateKategoriAlatDto) {}
