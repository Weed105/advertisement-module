import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterRequest } from './dto/register.dto';
import { LoginRequest } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("register")
  async register( @Body() dto : RegisterRequest){
    return await this.authService.register(dto);
  }

  @Post("token")
  @HttpCode(200)
  async login(@Body() dto : LoginRequest){
    return await this.authService.login(dto);
  }

}
