import { Body, Controller, HttpCode, HttpStatus, Param, Post, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserRequest } from './dto/createUser.dto';
import { UpdateUserRequest } from './dto/updateUser.dto';
import { Public } from 'src/common/decorators/public.decorator';
import { AccessGuard } from './guards/access.guard';
import { CreateUserResponse } from './interfaces/createUser.response.interface';
import { UpdateUserResponse } from './interfaces/updateUser.response.interface';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';

@Controller('service/:serviceId/user')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @ApiOperation({
    summary: "Добавления пользователя",
    description: "Метод для добавления пользователя стороннего сервиса в модуль рекламы."
  })
  @ApiResponse({ status: HttpStatus.CREATED, description: "Пользователь добален" })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @ApiResponse({ status: HttpStatus.FORBIDDEN, description: "Forbidden" })
  @ApiResponse({ status: HttpStatus.CONFLICT, description: "Дубликат пользователя" })
  @ApiParam({ name: "serviceId", description: "Идентификатор сервиса", type: Number })
  @ApiBearerAuth('jwt-auth')

  @UseGuards(AccessGuard)
  @Post('create')
  @HttpCode(201)
  async createUser(
    @Param('serviceId') serviceId: number,
    @Body() dto: CreateUserRequest): Promise<CreateUserResponse> {
    return await this.userService.createUser(serviceId, dto);
  }

  @ApiOperation({
    summary: "Изменения данных пользователя",
    description: "Метод для изменения данных пользователя стороннего сервиса в модуль рекламы."
  })
  @ApiResponse({ status: HttpStatus.CREATED, description: "Данные изменены" })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @ApiResponse({ status: HttpStatus.FORBIDDEN, description: "Forbidden" })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: "1 - Сервис не найден. 3 - Пользователь не найден." })
  @ApiParam({ name: "serviceId", description: "Идентификатор сервиса", type: Number })
  @ApiParam({ name: "externalUserId", description: "Идентификатор стороннего сервиса", type: String })
  @ApiBearerAuth('jwt-auth')

  @Public()
  @Post(':externalUserId/update')
  @HttpCode(201)
  async updateUser(
    @Param('serviceId') serviceId: number,
    @Param('externalUserId') externalUserId: string,
    @Body() dto: UpdateUserRequest): Promise<UpdateUserResponse> {
    return await this.userService.updateUser(serviceId, externalUserId, dto);
  }
}
