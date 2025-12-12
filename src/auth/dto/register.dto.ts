import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsNumber, IsString } from "class-validator";

export class RegisterRequest{

    @ApiProperty({
        description:"Название сервиса",
        example: "ServiceName",
        type: String,
    })
    @IsString({message: 'Логин должен быть строкой'})
    @IsNotEmpty({message:"Название сервиса не должно быть пустым"})
    serviceName:string;

    @ApiProperty({
        description:"Пароль сервиса",
        example: "ServicePassword",
        type: String,
    })
    @IsString({message: 'Пароль должен быть строкой'})
    @IsNotEmpty({message:"Пароль не должен быть пустым"})
    password: string;

    @ApiProperty({
        description:"Идентификатор контрагента",
        example: 1,
        type: Number,
    })
    @IsInt({message: "Идентификатор указывается в формате целого числа"})
    @IsNotEmpty({message:"Необходимо указать идентификатор контрагента"})
    contragentId: number;
}