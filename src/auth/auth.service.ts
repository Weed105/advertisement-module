import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ServiceEntity } from 'src/service/entities/service.entity';
import { Repository } from 'typeorm';
import { LoginRequest } from './dto/login.dto';
import bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import { JwtPayload } from './interfaces/jwt.interface';
import { RegisterRequest } from './dto/register.dto';
import ms from "ms";

@Injectable()
export class AuthService {
    private readonly JWT_SECRET: string;
    private readonly JWT_ACCESS_TOKEN_TTL: string;

    constructor(
        @InjectRepository(ServiceEntity)
        private readonly serviceRepository: Repository<ServiceEntity>,
        private readonly configService: ConfigService,
        private readonly jwtService: JwtService
    ) {
        this.JWT_SECRET = configService.getOrThrow<string>('JWT_SECRET');
        this.JWT_ACCESS_TOKEN_TTL = configService.getOrThrow<string>('JWT_ACCESS_TOKEN_TTL');

    }

    async register(dto: RegisterRequest) {
        const { serviceName, password, contragent_id } = dto;
        const existService = await this.serviceRepository.findOne({
            where: {
                name: serviceName
            }
        });
        if (existService) throw new ConflictException("Пользователь уже есть");

        const service = this.serviceRepository.create({
            name: serviceName,
            passwordHash: await bcrypt.hash(password, 10),
            contragent_id: { id: contragent_id },
        });

        return await this.serviceRepository.save(service);

    }

    async login(dto: LoginRequest) {
        const { serviceName, password } = dto;
        const ttlMs: any = ms(this.JWT_ACCESS_TOKEN_TTL as any);

        const service = await this.serviceRepository.findOne({
            where: {
                name: serviceName
            }
        });

        if (!service) throw new BadRequestException({
            code: '400:13',
            message: "Неверный логин или пароль",
        });

        const isValidPassword = await bcrypt.compare(password, service.passwordHash);
        if (!isValidPassword) throw new BadRequestException({
            code: '400:13',
            message: "Неверный логин или пароль",
        });
        
        const res = {
            "serviceId": service.id,
            "accessToken": this.generateToken(service.id),
            "expiresIn": new Date(Date.now() + ttlMs).toISOString(),
            "expiresInSec": ttlMs / 1000 - 1,

        }
        return res;
    }


    private generateToken(id: number) {
        const payload: JwtPayload = { id };
        const accessToken = this.jwtService.sign(payload, {
            expiresIn: this.JWT_ACCESS_TOKEN_TTL as any,
        })
        return accessToken;
    }

    async validate(id: number) {
        const user = await this.serviceRepository.findOne({
            where: {
                id: id
            }
        });

        if (!user) {
            throw new NotFoundException('Пользователь не найден');
        }
        return user;
    }
}
