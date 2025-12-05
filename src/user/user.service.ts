import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserRequest } from './dto/createUser.dto';
import { UpdateUserRequest } from './dto/updateUser.dto';
import { CreateUserResponse } from './interfaces/createUser.response.interface';
import { UpdateUserResponse } from './interfaces/updateUser.response.interface';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(UserEntity)
        private readonly userRepository: Repository<UserEntity>,
    ) {

    }
    async createUser(serviceId: number,  dto: CreateUserRequest) : Promise<CreateUserResponse> {
        const { externalUserId, birthDate, gender, lastName, firstName, patronymic, phone, email } = dto;

        const existUser = await this.userRepository.findOne({
            where: {
                externalUserId: externalUserId,
                service: { id: serviceId },
            }
        });

        if (existUser) throw new ConflictException("Дубликат пользователя");
        const user = this.userRepository.create({
            externalUserId: externalUserId,
            service: { id: serviceId },
            phone: phone,
            lastName: lastName,
            firstName: firstName,
            patronymic: patronymic,
            email: email,
            birthDate: birthDate,
            gender: gender
        });
        await this.userRepository.save(user);

        const res = {
            "externalUserId": externalUserId,
            "adsModuleUserId": user.id,
            "success": true
        }

        return res;
    }

    async updateUser(serviceId: number, externalUserId: string,  dto: UpdateUserRequest) : Promise<UpdateUserResponse>{

        const existService = await this.userRepository.findOne({
            where: {
                service: { id: serviceId },
            }
        });
        if (!existService) throw new NotFoundException({
            code: '1',
            message: 'Сервис не найден',
        });

        const existUser = await this.userRepository.findOne({
            where: {
                externalUserId: externalUserId,
                service: { id: serviceId },
            }
        });
        if (!existUser) throw new NotFoundException({
            code: '3',
            message: 'Пользователь не найден',
        });

        await this.userRepository.update(existUser.id, dto);

        const res = {
            "externalUserId": externalUserId,
            "adsModuleUserId": existUser.id,
            ...dto,
            "success": true
        }
        return res;
    }
}
