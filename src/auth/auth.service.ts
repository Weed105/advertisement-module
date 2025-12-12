import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ServiceEntity } from 'src/service/entities/service.entity';
import { Repository } from 'typeorm';
import { LoginRequest } from './dto/login.dto';
import bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './interfaces/jwt.interface';
import { RegisterRequest } from './dto/register.dto';
import ms from "ms";
import { RegisterResponse } from './interfaces/register.response.interface';
import { LoginResponse } from './interfaces/login.response.interface';
import { ContragentEntity } from 'src/contragent/entities/contragent.entity';
import { AuthErrors } from 'src/common/enums/error.enum';

@Injectable()
export class AuthService {
    private readonly JWT_ACCESS_TOKEN_TTL: ms.StringValue;

    constructor(
        @InjectRepository(ServiceEntity)
        private readonly serviceRepository: Repository<ServiceEntity>,
        @InjectRepository(ContragentEntity)
        private readonly contragentRepository: Repository<ContragentEntity>,
        configService: ConfigService,
        private readonly jwtService: JwtService
    ) {
        this.JWT_ACCESS_TOKEN_TTL = configService.getOrThrow<ms.StringValue>('JWT_ACCESS_TOKEN_TTL');

    }

    async register(dto: RegisterRequest) : Promise<RegisterResponse> {
        const { serviceName, password, contragentId } = dto;

        const existContragent = await this.contragentRepository.findOne({
            where:{
                id: contragentId
            }
        })
        if (!existContragent) throw new NotFoundException(`Контрагент с id ${contragentId} не найден`)

        const existService = await this.serviceRepository.findOne({
            where: {
                name: serviceName
            }
        });
        if (existService) throw new ConflictException("Сервис уже есть");

        const service = this.serviceRepository.create({
            name: serviceName,
            passwordHash: await bcrypt.hash(password, 10),
            contragentId: contragentId,
        });

        await this.serviceRepository.insert(service);
       
        return {id : service.id, name : service.name};

    }

    async login(dto: LoginRequest): Promise<LoginResponse> {
        const { serviceName, password } = dto;
        const ttlMs: any = ms(this.JWT_ACCESS_TOKEN_TTL as any);

        const service = await this.serviceRepository.findOne({
            where: {
                name: serviceName
            }
        });
        if (!service) throw new UnauthorizedException(AuthErrors.INVALID_CREDENTIALS);

        const isValidPassword = await bcrypt.compare(password, service.passwordHash);
        if (!isValidPassword) throw new UnauthorizedException(AuthErrors.INVALID_CREDENTIALS);

        const res = {
            "serviceId": service.id,
            "accessToken": this.generateToken(service.id, service.name),
            "expiresIn": new Date(Date.now() + ttlMs).toISOString(),
            "expiresInSec": ttlMs / 1000 - 1,

        }
        return res;
    }


    private generateToken(id: number, name: string) : string {
        const payload: JwtPayload = { id, name };
        const accessToken = this.jwtService.sign(payload, {
            expiresIn: this.JWT_ACCESS_TOKEN_TTL,
        })
        return accessToken;
    }

    async validate(id: number): Promise<JwtPayload> {
        const user = await this.serviceRepository.findOne({
            where: {
                id: id
            }
        });

        if (!user) {
            throw new NotFoundException('Пользователь не найден');
        }

        const payload: JwtPayload = {
            id: user.id,
            name: user.name
        };

        return payload;
    }
}
