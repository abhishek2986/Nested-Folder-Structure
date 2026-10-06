import { IsEmail, IsInt, IsString } from "class-validator";

export class CreateUserDto {
  @IsString()
  firstname: string;
  @IsString()
  lastname: string;
  @IsEmail()
  email: string;
  @IsString()
  password: string;
  @IsInt()
  roleid:number
}
