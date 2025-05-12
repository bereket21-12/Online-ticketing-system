import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  UploadedFile,
  UseInterceptors,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UsersService } from './user.service';
import { User } from '@prisma/client';
import { ApiResponse } from '@nestjs/swagger';
import { UserDto } from './dto/user.dto';
import { Public } from 'src/auth/public.decorator';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
@ApiResponse({ type: UserDto })
export class UserController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @Public()
  @UseInterceptors(FileInterceptor('image'))
  async create(
    @Body() user: CreateUserDto,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<User> {
    try {
      return await this.usersService.createUser(user, file);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unexpected error occurred';
      throw new HttpException(errorMessage, HttpStatus.BAD_REQUEST);
    }
  }

  @Get()
  @Public()
  async findAll(): Promise<User[]> {
    return await this.usersService.findAll();
  }

  @Get(':id')
  @Public()
  async findOne(@Param('id') id: number): Promise<User> {
    try {
      return await this.usersService.findOne(id);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unexpected error occurred';
      throw new HttpException(errorMessage, HttpStatus.NOT_FOUND);
    }
  }

  @Get('email/:email')
  @Public()
  async findOneByEmail(@Param('email') email: string): Promise<User> {
    try {
      return await this.usersService.findoneByEmail(email);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unexpected error occurred';
      throw new HttpException(errorMessage, HttpStatus.NOT_FOUND);
    }
  }

  @Put(':id')
  @Public()
  @UseInterceptors(FileInterceptor('image'))
  async update(
    @Param('id') id: number,
    @Body() user: User,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<User> {
    try {
      return await this.usersService.update(id, user, file);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unexpected error occurred';
      throw new HttpException(errorMessage, HttpStatus.BAD_REQUEST);
    }
  }

  @Delete(':id')
  @Public()
  async remove(@Param('id') id: number): Promise<User> {
    try {
      return await this.usersService.remove(id);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unexpected error occurred';
      throw new HttpException(errorMessage, HttpStatus.NOT_FOUND);
    }
  }
}
