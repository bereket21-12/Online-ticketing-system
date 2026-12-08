import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class CategoryService {
  constructor(private prisma: PrismaService) {}

  async CreateCategory(name: string) {
    const newCategory = await this.prisma.category.create({
      data: {
        name,
      },
    });
    return newCategory;
  }

  async findAll() {
    const categories = await this.prisma.category.findMany();
    return categories;
  }
  async findOne(id: number) {
    const category = await this.prisma.category.findUnique({
      where: {
        id: Number(id),
      },
    });
    if (!category) {
      throw new Error(`Category with ID ${id} not found`);
    }
    return category;
  }

  async update(id: number, name: string) {
    const updatedCategory = await this.prisma.category.update({
      where: {
        id: Number(id),
      },
      data: {
        name,
      },
    });
    return updatedCategory;
  }
  async remove(id: number) {
    const deletedCategory = await this.prisma.category.delete({
      where: {
        id: Number(id),
      },
    });
    return deletedCategory;
  }
}
