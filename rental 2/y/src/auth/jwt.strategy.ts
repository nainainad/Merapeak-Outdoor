// src/auth/jwt.strategy.ts

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {
    const secret = configService.get<string>('JWT_SECRET');
    if (!secret) throw new Error('JWT_SECRET not set!');

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret,
    });
  }

  async validate(payload: { sub: number; email: string; role: string }) {
    // Validasi token untuk user admin
    const user = await this.prisma.admin.findUnique({
      where: { adminId: payload.sub },
    });

    if (!user || user.role !== 'admin') {
      throw new UnauthorizedException('Invalid user or insufficient role.');
    }

    // Mengembalikan objek user yang akan diinjeksikan ke `req.user`
    return { userId: user.adminId, email: user.email, role: user.role };
  }
}
