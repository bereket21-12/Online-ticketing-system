import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { PermissionService } from './permission.service';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';
import { ApiResponse } from '@nestjs/swagger';
import { Public } from 'src/auth/public.decorator';
import { PermissionDto } from './dto/permission.dto';

@Controller('permission')
@ApiResponse({ type: [PermissionDto] })
export class PermissionController {
  constructor(private readonly permissionService: PermissionService) {}

  @Post()
  @Public()
  create(@Body() createPermissionDto: CreatePermissionDto) {
    return this.permissionService.create(createPermissionDto);
  }

  @Get()
  @Public()
  findAll() {
    return this.permissionService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.permissionService.findOne(id);
  }

  @Patch(':id')
  @Public()
  update(
    @Param('id') id: number,
    @Body() updatePermissionDto: UpdatePermissionDto,
  ) {
    return this.permissionService.update(id, updatePermissionDto);
  }

  @Delete(':id')
  @Public()
  remove(@Param('id') id: number) {
    return this.permissionService.remove(id);
  }
}
