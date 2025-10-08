import {
  Injectable,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  // Semua logika autentikasi, registrasi, dan login pelanggan dihapus.
  // Metode `validateCustomer`, `register`, dan `login` dihapus.
}