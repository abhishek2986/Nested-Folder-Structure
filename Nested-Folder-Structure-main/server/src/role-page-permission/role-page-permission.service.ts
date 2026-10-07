import { Injectable } from '@nestjs/common';
import { CreateRolePagePermissionDto } from './dto/create-role-page-permission.dto';
import { UpdateRolePagePermissionDto } from './dto/update-role-page-permission.dto';
import { RolePagePermission } from './entities/role-page-permission.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Page } from '../page/entities/page.entity';

@Injectable()
export class RolePagePermissionService {
  constructor(
    @InjectRepository(RolePagePermission)
    private rolepagepermissionrepository: Repository<RolePagePermission>,
  ) {}
 async create(createRolePagePermissionDto: CreateRolePagePermissionDto) {
return this.rolepagepermissionrepository.save(createRolePagePermissionDto);
  }

  findAll() {
    return `This action returns all rolePagePermission`;
  }

  findOne(id: number) {
    return this.rolepagepermissionrepository.find({ relations: {permission:true,page:true}, where: { rid: id }
 }); 
  }  

  async update(id: number, updateRolePagePermissionDto: UpdateRolePagePermissionDto) {
      await this.rolepagepermissionrepository.delete({rid:id});
    return this.rolepagepermissionrepository.save(updateRolePagePermissionDto);
  }

  remove(id: number) {
    return `This action removes a #${id} rolePagePermission`;
  }
}
