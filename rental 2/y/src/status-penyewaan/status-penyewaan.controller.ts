import { Controller, Get } from '@nestjs/common';
import { StatusPenyewaanService } from './status-penyewaan.service';

@Controller('status-penyewaan')
export class StatusPenyewaanController {
  constructor(
    private readonly statusPenyewaanService: StatusPenyewaanService,
  ) {}

  @Get()
  findAll() {
    return this.statusPenyewaanService.findAll();
  }
}
