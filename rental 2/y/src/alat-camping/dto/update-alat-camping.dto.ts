import { PartialType } from '@nestjs/mapped-types';
import { CreateAlatCampingDto } from './create-alat-camping.dto';

export class UpdateAlatCampingDto extends PartialType(CreateAlatCampingDto) {}
