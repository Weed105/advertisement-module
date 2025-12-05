import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterRequest } from './dto/register.dto';
import { LoginRequest } from './dto/login.dto';
import { Public } from 'src/common/decorators/public.decorator';
import { RegisterResponse } from './interfaces/register.response.interface';
import { LoginResponse } from './interfaces/login.response.interface';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiUnauthorizedResponse } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @ApiOperation({
    summary: "Регистрация",
    description: "Регистрация нового сервиса"
  })
  @ApiCreatedResponse({description: "Сервис зарегистрирован"})
  @Public()
  @Post("register")
  async register(@Body() dto: RegisterRequest): Promise<RegisterResponse> {
    return await this.authService.register(dto);
  }

  @ApiOperation({
    summary: "Авторизация",
    description: "Авторизация стороннего сервиса в рекламном модуле"
  })
  @ApiOkResponse({ description: "Успешная авторизация"})
  @ApiUnauthorizedResponse({description: "Неверный логин или пароль"})
  @Public()
  @Post("token")
  @HttpCode(200)
  async login(@Body() dto: LoginRequest): Promise<LoginResponse> {
    return await this.authService.login(dto);
  }

}
