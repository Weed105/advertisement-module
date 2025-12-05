import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";

export enum Gender {
    MALE = 'MALE',
    FEMALE = 'FEMALE'
}

export class CreateUserRequest {
    @ApiProperty({
        description: "Идентификатор пользователя из стороннего сервиса",
        example: "2001",
        type: String
    })
    @IsString({ message: "externalUserId должно быть строкой" })
    @IsNotEmpty({ message: 'externalUserId - обязательно для заполнения' })
    externalUserId: string;

    @ApiPropertyOptional({
        description: "Дата рождения пользователя",
        example: "24.10.1992",
        type: String
    })
    @IsString({ message: "birthDate должно быть строкой" })
    @IsOptional()
    birthDate?: string;

    @ApiPropertyOptional({
        description: "Пол пользователя",
        enum: Gender,
        example: Gender.MALE,
    })
    @IsEnum(Gender, { message: "gender должно быть MALE или FEMALE" })
    @IsOptional()
    gender?: Gender;

    @ApiPropertyOptional({
        description: "Фамилия пользователя",
        example: "Иванов",
        type: String
    })
    @IsString({ message: "lastName должно быть строкой" })
    @IsOptional()
    lastName?: string;

    @ApiPropertyOptional({
        description: "Имя пользователя",
        example: "Иван",
        type: String
    })
    @IsString({ message: "firstName должно быть строкой" })
    @IsOptional()
    firstName?: string;

    @ApiPropertyOptional({
        description: "Отчество пользователя",
        example: "Иванович",
        type: String
    })
    @IsString({ message: "patronymic должно быть строкой" })
    @IsOptional()
    patronymic?: string;

    @ApiPropertyOptional({
        description: "Телефон пользователя",
        example: "89871234567",
        type: String
    })
    @IsString({ message: "phone должно быть строкой" })
    // @IsPhoneNumber("RU")
    @IsOptional()
    phone?: string;

    @ApiPropertyOptional({
        description: "Адрес электронной почты пользователя",
        example: null,
        type: String
    })
    @IsString({ message: "email должно быть строкой" })
    @IsEmail({}, { message: "email должен быть формата почтового адреса" })
    @IsOptional()
    email?: string;
}