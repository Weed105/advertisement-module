import { ApiProperty } from "@nestjs/swagger";

export class RegisterRequest{

    @ApiProperty({
        description:"Название сервиса",
        example: "ServiceName",
        type: String,
    })
    serviceName:string;

    @ApiProperty({
        description:"Пароль сервиса",
        example: "ServicePassword",
        type: String,
    })
    password: string;

    @ApiProperty({
        description:"Идентификатор контрагента",
        example: "1",
        type: Number,
    })
    contragentId: number;
}