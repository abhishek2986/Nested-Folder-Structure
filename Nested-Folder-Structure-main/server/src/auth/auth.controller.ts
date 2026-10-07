import {
  Controller,
  Post,
  UseGuards,
  Req,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthGuard } from '@nestjs/passport';
@Controller('auth')
export class AuthController {
  constructor(private jwtService: JwtService) {}
  @Post('/login')
  @UseGuards(AuthGuard('local')) 
   login(@Req() req: any) {
    const user: {
      id: number;
      firstname: string;
      lastname: string;
      email: string;
      password: string;
      roleid: string;
      role: { id: number; role_Name: string };
    } = req.user;
    console.log(user);
    const payload = {
      userId: user.id,
      firstname: user.firstname,
      lastname: user.lastname,
      email: user.email,
      roleid: user.roleid,
      role: user.role.role_Name
    };
    return { token: this.jwtService.sign(payload) ,user:payload};
  }
}





