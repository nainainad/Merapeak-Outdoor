import { Controller, Get, Param } from '@nestjs/common';
import { StatusLogService } from './status-log.service';

@Controller('status-log')
export class StatusLogController {
  constructor(private readonly statusLogService: StatusLogService) {}

  @Get(':penyewaanId')
  async getLogsByPenyewaan(@Param('penyewaanId') penyewaanId: string) {
    return this.statusLogService.findLogsByPenyewaan(Number(penyewaanId));
  }
}
