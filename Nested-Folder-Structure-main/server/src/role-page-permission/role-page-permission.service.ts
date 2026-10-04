import { Injectable } from '@nestjs/common';
import { CreateRolePagePermissionDto } from './dto/create-role-page-permission.dto';
import { UpdateRolePagePermissionDto } from './dto/update-role-page-permission.dto';
import { RolePagePermission } from './entities/role-page-permission.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class RolePagePermissionService {
  constructor(
    @InjectRepository(RolePagePermission)
    private rolepagepermissionrepository: Repository<RolePagePermission>,
  ) {}
  create(createRolePagePermissionDto: CreateRolePagePermissionDto) {
    return 'This action adds a new rolePagePermission';
  }

  findAll() {
    return `This action returns all rolePagePermission`;
  }

  findOne(id: number) {
    return this.rolepagepermissionrepository.find({ where: { rid: id } });
  }

  update(id: number, updateRolePagePermissionDto: UpdateRolePagePermissionDto) {
    return `This action updates a #${id} rolePagePermission`;
  }

  remove(id: number) {
    return `This action removes a #${id} rolePagePermission`;
  }
}
