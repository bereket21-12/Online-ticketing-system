/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  Body,
  Controller,
  Post,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { Public } from './public.decorator';
import { AuthService } from './auth.service';
import { User } from '@prisma/client';
import { JwtRefreshGuard } from './guards/jwt-refresh.guard';
import { LoginDto } from './dto/login.dto';
import { ApiBody, ApiConsumes, ApiResponse } from '@nestjs/swagger';
import { TokenResponseDto } from './dto/loginResponse.dto';
import { RefreshDto } from './dto/refresh.dto';
import { UsersService } from '../user/user.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService,
  ) {}

  @Public()
  @ApiResponse({
    status: 200,
    description: 'Login successful',
    type: TokenResponseDto,
  })
  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    console.log('loginDto', loginDto); // Debug: log the incoming payload
    if (!loginDto.email) {
      throw new UnauthorizedException('Email is required');
    }
    const user: User = await this.authService.validateUser(
      loginDto.email,
      loginDto.password,
    );
    if (!user) {
      throw new UnauthorizedException('Invalid username or password');
    }

    return this.authService.login({
      email: user.email,
      userId: user.id.toString(),
    });
  }

  @Public()
  @Post('refresh')
  @ApiResponse({
    status: 200,
    description: 'Login successful',
    type: TokenResponseDto,
  })
  @ApiConsumes('application/json')
  @ApiBody({
    type: RefreshDto,
    description: 'Refresh token',
    required: true,
  })
  @UseGuards(JwtRefreshGuard)
  async refreshToken(@Req() req: Request & { user: { sub: string } }) {
    const user = req.user;
    // Fetch user by ID to get the email
    const fetchedUser = await this.usersService.findById(user.sub);
    if (!fetchedUser) {
      throw new UnauthorizedException('User not found');
    }
    return this.authService.login(
      {
        userId: fetchedUser.id.toString(),
        email: fetchedUser.email,
      },
      true,
    );
  }
}
