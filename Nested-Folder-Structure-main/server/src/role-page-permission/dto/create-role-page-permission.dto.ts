import { IsInt } from 'class-validator';

export class CreateRolePagePermissionDto {
  @IsInt()
  rid: number;
  @IsInt()
  pageid: number;
  @IsInt()
  pid: number;
}
