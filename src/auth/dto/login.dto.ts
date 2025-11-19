import { IsNotEmpty, IsString } from 'class-validator';

export class LoginRequest {
    @IsString({message: 'Логин должен быть строкой'})
    @IsNotEmpty({message: 'Логин не должен быть пустым'})
    serviceName: string;

    @IsString({message: 'Пароль должен быть строкой'})
    @IsNotEmpty({message: 'Пароль не должен быть пустым'})
    password: string;
}