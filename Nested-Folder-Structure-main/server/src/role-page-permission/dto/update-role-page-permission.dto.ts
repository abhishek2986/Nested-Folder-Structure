import { PartialType } from '@nestjs/mapped-types';
import { CreateRolePagePermissionDto } from './create-role-page-permission.dto';

export class UpdateRolePagePermissionDto extends PartialType(CreateRolePagePermissionDto) {}
