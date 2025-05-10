import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { RoleService } from './role.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { ApiResponse } from '@nestjs/swagger';
import { Public } from 'src/auth/public.decorator';
import { RoleDto } from './dto/role.dto';

@Controller('role')
@ApiResponse({ type: [RoleDto] })
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Post()
  @Public()
  create(@Body() createRoleDto: CreateRoleDto) {
    return this.roleService.create(createRoleDto);
  }

  @Get()
  @Public()
  findAll() {
    return this.roleService.findAll();
  }

  @Get('filter-users')
  @Public()
  async filterUsersByRole(@Query('name') name: string) {
    console.log('filterUsersByRole -controller', name);
    return this.roleService.filterUsersByRole(name);
  }

  @Get(':id')
  @Public()
  findOne(@Param('id') id: number) {
    return this.roleService.findOne(id);
  }

  @Patch(':id')
  @Public()
  update(@Param('id') id: number, @Body() updateRoleDto: UpdateRoleDto) {
    return this.roleService.update(id, updateRoleDto);
  }

  @Delete(':id')
  @Public()
  remove(@Param('id') id: number) {
    return this.roleService.remove(id);
  }
}
