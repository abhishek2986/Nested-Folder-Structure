import { Module } from '@nestjs/common';
import { RolePagePermissionService } from './role-page-permission.service';
import { RolePagePermissionController } from './role-page-permission.controller';
import { RolePagePermission } from './entities/role-page-permission.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([RolePagePermission])],
  controllers: [RolePagePermissionController],
  providers: [RolePagePermissionService],
})
export class RolePagePermissionModule {}
