import { Controller, Get } from '@nestjs/common';
import { EmailService } from './email.service';

@Controller('email')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @Get('test')
  async sendTestEmail() {
    await this.emailService.sendMail(
      'muhammad.syahidulhaq@widyatama.ac.id', // ganti dengan email tujuan
      'Tes Email dari NestJS',
      '<h1>Halo! 🚀</h1><p>Email ini berhasil dikirim dari aplikasi NestJS kamu 🎉</p>',
    );
    return { message: 'Email tes berhasil dikirim!' };
  }
}
