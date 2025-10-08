import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // Semua endpoint login dan register dihapus karena pelanggan tidak lagi memiliki akun.
  // Jika ada role lain seperti "admin" yang perlu login, endpoint-nya harus dipertahankan di sini.
  // Karena tidak ada informasi tentang admin, kita asumsikan controller ini sepenuhnya dihapus atau dikosongkan.
}