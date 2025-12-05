import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class LoginRequest {
    @ApiProperty({
        description:"Логин",
        example: "string",
        type: String
    })
    @IsString({message: 'Логин должен быть строкой'})
    @IsNotEmpty({message: 'Логин не должен быть пустым'})
    serviceName: string;

    @ApiProperty({
        description:"Пароль",
        example: "string",
        type: String
    })
    @IsString({message: 'Пароль должен быть строкой'})
    @IsNotEmpty({message: 'Пароль не должен быть пустым'})
    password: string;
}