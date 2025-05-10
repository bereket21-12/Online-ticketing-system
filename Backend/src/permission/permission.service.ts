import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';
import { Permission } from '@prisma/client';

@Injectable()
export class PermissionService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreatePermissionDto): Promise<Permission> {
    const permission = await this.prisma.permission.create({
      data: data,
    });

    return permission;
  }

  async findAll() {
    const permissions = await this.prisma.permission.findMany();

    return permissions;
  }

  async findOne(id: number) {
    const permission = await this.prisma.permission.findUnique({
      where: { id: Number(id) },
    });

    return permission;
  }

  async update(id: number, data: UpdatePermissionDto): Promise<Permission> {
    const updatedPermission = await this.prisma.permission.update({
      where: { id: Number(id) },
      data: data,
    });

    return updatedPermission;
  }

  async remove(id: number): Promise<Permission> {
    return this.prisma.permission.delete({ where: { id: Number(id) } });
  }
}
