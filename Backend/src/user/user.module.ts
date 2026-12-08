import { Module } from '@nestjs/common';
import { UsersService } from './user.service';
import { PrismaService } from '../../prisma/prisma.service';
import { FileuploadService } from 'src/fileupload/fileupload.service';
import { UserController } from './user.controller';

@Module({
  providers: [UsersService, PrismaService, FileuploadService],
  exports: [UsersService],
  controllers: [UserController],
})
export class UserModule {}
