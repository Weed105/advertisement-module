import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserRequest } from './dto/create-user.dto';
import type { Request } from 'express';
import { UpdateUserRequest } from './dto/update-user.dto';
import { ServiceEntity } from 'src/service/entities/service.entity';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(UserEntity)
        private readonly userRepository: Repository<UserEntity>,
    ) {

    }
    async createUser(service_id: number, req: Request, dto: CreateUserRequest) {
        const { externalUserId, birthDate, gender, lastName, firstName, patronymic, phone, email } = dto;

        if ((req.user as UserEntity).id != service_id as number) {
            throw new ForbiddenException();
        }

        const existUser = await this.userRepository.findOne({
            where: {
                external_user_id: externalUserId,
                service_id: { id: service_id },
            }
        });

        if (existUser) throw new ConflictException("Дубликат пользователя");
        const user = this.userRepository.create({
            external_user_id: externalUserId,
            service_id: { id: service_id },
            phone: phone,
            lastName: lastName,
            firstName: firstName,
            patronymic: patronymic,
            email: email,
            birth_date: birthDate,
            gender: gender
        });
        await this.userRepository.save(user);

        const res = {
            "externalUserId": externalUserId,
            "adsModuleUserId": await this.userRepository.getId(user),
            "success": true
        }

        return res;
    }

    async updateUser(service_id: number, externalUserId: string, req: Request, dto: UpdateUserRequest) {
        // if ((req.user as UserEntity).id != service_id as number) {
        //     throw new ForbiddenException();
        // }

        const existService = await this.userRepository.findOne({
            where: {
                service_id: { id: service_id },
            }
        });
        if (!existService) throw new NotFoundException({
            code: '404:1',
            message: 'Сервис не найден',
        });

        const existUser = await this.userRepository.findOne({
            where: {
                external_user_id: externalUserId,
                service_id: { id: service_id },
            }
        });
        if (!existUser) throw new NotFoundException({
            code: '404:3',
            message: 'Пользователь не найден',
        });

        Object.assign(existUser, dto);

        await this.userRepository.save(existUser);
        const res = {
            "externalUserId": externalUserId,
            "adsModuleUserId": existUser.id,
            ...dto,
            "success": true
        }
        return res;
    }
}
