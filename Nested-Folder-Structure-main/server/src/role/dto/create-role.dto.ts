import { IsInt, IsNumber, IsString } from 'class-validator';

export class CreateRoleDto {
  @IsInt()
  rid: number;
  @IsString()
  role_Name: string;
}
