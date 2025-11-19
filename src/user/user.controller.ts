import { Body, Controller, HttpCode, Param, Post, Req, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { AuthGuard } from '@nestjs/passport';
import { CreateUserRequest } from './dto/create-user.dto';
import type { Request } from 'express';
import { UpdateUserRequest } from './dto/update-user.dto';

@Controller('service/:serviceId/user')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post('create')
  @HttpCode(201)
  async createUser(
    @Param('serviceId') service_id: number,
    @Req() req: Request,
    @Body() dto: CreateUserRequest) {
    return await this.userService.createUser(service_id, req, dto);
  }

  // @UseGuards(AuthGuard('jwt'))
  @Post(':externalUserId/update')
  @HttpCode(201)
  async updateUser(
    @Param('serviceId') service_id: number,
    @Param('externalUserId') externalUserId: string,
    @Req() req: Request,
    @Body() dto: UpdateUserRequest) {
    return await this.userService.updateUser(service_id, externalUserId, req, dto);
  }
}
