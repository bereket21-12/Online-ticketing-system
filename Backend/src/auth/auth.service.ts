import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import { User } from '@prisma/client';
import {
  ACCESS_TOKEN_TTL,
  JWT_SECRET,
  REFRESH_TOKEN_TTL,
} from '../config/config';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, pass?: string): Promise<User> {
    const user: User | null = await this.usersService.findEmailIfExists(email);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = pass
      ? await bcrypt.compare(pass, user.password)
      : false;
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return user;
  }

  async login(user: { email?: string; userId: string }, byId: boolean = false) {
    if (!user || !user.userId) {
      throw new UnauthorizedException('Invalid user object passed to login');
    }

    // If byId, fetch user by ID to get the email
    if (byId) {
      const fetchedUser = await this.usersService.findById(user.userId);
      if (!fetchedUser) {
        throw new UnauthorizedException('User not found');
      }
      user.email = fetchedUser.email;
    }

    const accessPayload = { email: user.email, sub: user.userId };
    const refreshPayload = { sub: user.userId };
    const idPayload = {
      email: user.email,
      userId: user.userId,
      issuedAt: Date.now(),
    };

    return {
      access_token: this.jwtService.sign(accessPayload, {
        expiresIn: ACCESS_TOKEN_TTL,
      }),
      id_token: this.jwtService.sign(idPayload, {
        expiresIn: ACCESS_TOKEN_TTL,
      }),
      refresh_token: this.jwtService.sign(refreshPayload, {
        expiresIn: REFRESH_TOKEN_TTL,
        secret: JWT_SECRET || 'default',
      }),
    };
  }
}
