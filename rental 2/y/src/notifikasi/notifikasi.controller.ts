import { Controller, Get, Patch, Param, Req, UseGuards } from '@nestjs/common';
import { NotifikasiService } from './notifikasi.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('notifikasi')
@UseGuards(JwtAuthGuard)
export class NotifikasiController {
  constructor(private readonly notifikasiService: NotifikasiService) {}

  @Get()
  async findAll(@Req() req) {
    const adminId = req.user.adminId; // dari JWT payload
    return this.notifikasiService.findAll(adminId);
  }

  @Get('unread-count')
  async getUnreadCount(@Req() req) {
    const adminId = req.user.adminId; // dari JWT payload
    return this.notifikasiService.countUnread(adminId);
  }

  @Patch(':id')
  async markAsRead(@Param('id') id: string) {
    return this.notifikasiService.markAsRead(Number(id));
  }
}
