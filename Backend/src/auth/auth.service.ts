import { Injectable } from '@nestjs/common';
import { UsersService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import { User } from '@prisma/client';
import { JWT_SECRET } from '../../config/config';
import * as bcrypt from 'bcrypt';
@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, pass?: string): Promise<any> {
    const user: User | null = await this.usersService.findoneByEmail(email);

    if (!user) {
      return null;
    }

    const isPasswordValid =
      pass && user.password ? await bcrypt.compare(pass, user.password) : false;
    if (!isPasswordValid) {
      throw new Error('Invalid password');
    }

    const { ...result } = user;
    return result;
  }

  async login(user: { email?: string; userId: string }, byId: boolean = false) {
    if (!user || !user.userId) {
      throw new Error('Invalid user object passed to login method');
    }

    // If byId, fetch user by ID to get the email
    if (byId) {
      const fetchedUser = await this.usersService.findById(user.userId);
      if (!fetchedUser) {
        throw new Error('User not found');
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
        expiresIn: '15m',
      }),
      id_token: this.jwtService.sign(idPayload, {
        expiresIn: '1h',
      }),
      refresh_token: this.jwtService.sign(refreshPayload, {
        expiresIn: '7d',
        secret: JWT_SECRET || 'default',
      }),
    };
  }
}
