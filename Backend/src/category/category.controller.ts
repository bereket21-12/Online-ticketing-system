import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Public } from 'src/auth/public.decorator';

@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post()
  @Public()
  async create(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoryService.CreateCategory(createCategoryDto.name);
  }

  @Get()
  @Public()
  async findAll() {
    return this.categoryService.findAll();
  }

  @Get(':id')
  @Public()
  async findOne(@Param('id') id: number) {
    return this.categoryService.findOne(id);
  }

  @Put(':id')
  @Public()
  async update(
    @Param('id') id: number,
    @Body() updateCategoryDto: UpdateCategoryDto,
  ) {
    if (!updateCategoryDto.name) {
      throw new Error('Name is required');
    }
    return this.categoryService.update(id, updateCategoryDto.name);
  }

  @Delete(':id')
  @Public()
  async remove(@Param('id') id: number) {
    return this.categoryService.remove(id);
  }
}
