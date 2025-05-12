import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { Role } from '@prisma/client';

@Injectable()
export class RoleService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateRoleDto): Promise<Role> {
    const { permissionIds, ...roleData } = data;

    const role = await this.prisma.role.create({
      data: roleData,
    });

    const roleId = role.id.toString();

    await this.prisma.rolePermission.createMany({
      data: permissionIds.map((permissionId) => ({
        roleId: Number(roleId),
        permissionId,
      })),
    });

    return role;
  }

  async findAll() {
    const roles = await this.prisma.role.findMany({
      include: {
        permissions: {
          select: {
            permission: {
              select: {
                id: true,
                action: true,
                subject: true,
              },
            },
          },
        },
      },
    });

    return roles;
  }

  async findOne(id: number) {
    const role = await this.prisma.role.findUnique({
      where: { id: Number(id) },
      include: {
        permissions: true,
      },
    });
    if (!role) return null;

    return role;
  }

  async update(id: number, data: UpdateRoleDto): Promise<Role> {
    const { permissionIds, ...role } = data;
    const updatedRole = await this.prisma.role.update({
      where: { id: Number(id) },
      data: {
        ...role,
      },
    });

    if (permissionIds) {
      await this.prisma.rolePermission.deleteMany({
        where: { roleId: Number(id) },
      });

      await this.prisma.rolePermission.createMany({
        data: permissionIds.map((permissionId: number) => ({
          roleId: Number(id),
          permissionId: Number(permissionId),
        })),
      });
    }

    return updatedRole;
  }

  async remove(id: number): Promise<Role> {
    return this.prisma.role.delete({ where: { id: Number(id) } });
  }

  async filterUsersByRole(name: string) {
    return this.prisma.role.findMany({
      where: {
        name: {
          contains: name,
          mode: 'insensitive',
        },
      },
      include: {
        users: true,
      },
    });
  }
}
