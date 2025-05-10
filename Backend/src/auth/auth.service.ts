import { Injectable } from '@nestjs/common';
import { UsersService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(username: string, pass: string): Promise<any> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const user = await this.usersService.findoneByEmail(username);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (user && user.password === pass) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unused-vars
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  login(user: any) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const payload = { username: user?.username, sub: user.userId };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}

// import { Injectable, UnauthorizedException } from '@nestjs/common';
// import { UsersService } from '../user/user.service';
// import { JwtService } from '@nestjs/jwt';

// @Injectable()
// export class AuthService {
//   constructor(
//     private usersService: UsersService,
//     private jwtService: JwtService,
//   ) {}

//   async validateUser(username: string, pass: string): Promise<any> {
//     const user = await this.usersService.findOne(username);
//     if (user && user.password === pass) {
//       const { password, ...result } = user;
//       return result;
//     }
//     return null;
//   }

//   async login(user: any) {
//     const payload = { username: user.username, sub: user.userId };

//     const accessToken = this.jwtService.sign(payload, {
//       secret: process.env.JWT_ACCESS_SECRET,
//       expiresIn: '15m',
//     });

//     const refreshToken = this.jwtService.sign(payload, {
//       secret: process.env.JWT_REFRESH_SECRET,
//       expiresIn: '7d',
//     });

//     // Optionally store refresh token (hash it in real apps)
//     await this.usersService.saveRefreshToken(user.userId, refreshToken);

//     return {
//       access_token: accessToken,
//       refresh_token: refreshToken,
//     };
//   }

//   async refreshToken(userId: string, incomingRefreshToken: string) {
//     const user = await this.usersService.findById(userId);

//     if (
//       !user ||
//       !user.refreshToken ||
//       user.refreshToken !== incomingRefreshToken
//     ) {
//       throw new UnauthorizedException('Invalid refresh token');
//     }

//     const payload = { username: user.username, sub: user.userId };

//     const newAccessToken = this.jwtService.sign(payload, {
//       secret: process.env.JWT_ACCESS_SECRET,
//       expiresIn: '15m',
//     });

//     return {
//       access_token: newAccessToken,
//     };
//   }
// }
