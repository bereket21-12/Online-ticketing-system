import { BadRequestException, Injectable } from '@nestjs/common';
import { User } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { FileuploadService } from 'src/fileupload/fileupload.service';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(
    private prisma: PrismaService,
    private fileUpload: FileuploadService,
  ) {}

  async createUser(
    user: CreateUserDto,
    file: Express.Multer.File,
  ): Promise<User> {
    const existingUser = await this.findEmailIfExists(user.email);

    if (existingUser) {
      throw new BadRequestException('email is already taken ');
    }

    const hashedPassword = await bcrypt.hash(user.password, 10);

    const image = await this.fileUpload.uploadImage(file, 'User');
    const newUser = await this.prisma.user.create({
      data: {
        ...user,
        image: image,
        password: hashedPassword,
        roleId: user.roleId ? parseInt(user.roleId.toString(), 10) : null,
      },
    });
    return newUser;
  }
  async findAll(): Promise<User[]> {
    const users = await this.prisma.user.findMany();
    return users;
  }
  async findOne(id: number): Promise<User> {
    const user = await this.prisma.user.findUnique({
      where: {
        id: Number(id),
      },
    });
    if (!user) {
      throw new Error(`User with ID ${id} not found`);
    }
    return user;
  }

  async findById(id: string): Promise<User> {
    const user = await this.prisma.user.findUnique({
      where: {
        id: Number(id),
      },
    });
    if (!user) {
      throw new Error(`User with ID ${id} not found`);
    }
    return user;
  }

  async findByUsername(email: string): Promise<User> {
    const user = await this.prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    if (!user) {
      throw new Error(`User with email ${email} not found`);
    }
    return user;
  }

  async findoneByEmail(email: string): Promise<User> {
    if (!email) {
      throw new Error('Email must be provided to findoneByEmail');
    }
    const user = await this.prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    if (!user) {
      throw new Error(`User with email ${email} not found`);
    }
    return user;
  }

  async findEmailIfExists(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async update(
    id: number,
    user: User,
    file: Express.Multer.File,
  ): Promise<User> {
    const imageurl = await this.fileUpload.uploadImage(file, 'User');
    const updatedUser = await this.prisma.user.update({
      where: {
        id: Number(id),
      },
      data: {
        ...user,
        ...(imageurl && { image: imageurl }),
        roleId:
          user.roleId !== null ? parseInt(user.roleId.toString(), 10) : null,
      },
    });
    return updatedUser;
  }
  async remove(id: number): Promise<User> {
    const user = await this.prisma.user.delete({
      where: {
        id: Number(id),
      },
    });
    return user;
  }
}
