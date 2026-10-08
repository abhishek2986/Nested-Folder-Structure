import { IsInt, IsString } from "class-validator";

export class CreatePermissionDto {
 @IsInt()
    pid: number;
@IsString()
  ptype: string;
}
