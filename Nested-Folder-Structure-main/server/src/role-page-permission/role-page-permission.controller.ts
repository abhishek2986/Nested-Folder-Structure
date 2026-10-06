import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { RolePagePermissionService } from './role-page-permission.service';
import { CreateRolePagePermissionDto } from './dto/create-role-page-permission.dto';
import { UpdateRolePagePermissionDto } from './dto/update-role-page-permission.dto';

@Controller('role-page-permission')
export class RolePagePermissionController {
  constructor(private readonly rolePagePermissionService: RolePagePermissionService) {}

  @Post()
  create(@Body() createRolePagePermissionDto: CreateRolePagePermissionDto) {
    return this.rolePagePermissionService.create(createRolePagePermissionDto);
  }

  @Get()
  findAll() {
    return this.rolePagePermissionService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rolePagePermissionService.findOne(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateRolePagePermissionDto: UpdateRolePagePermissionDto) {
    return this.rolePagePermissionService.update(+id, updateRolePagePermissionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rolePagePermissionService.remove(+id);
  }
}
