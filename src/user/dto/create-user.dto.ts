import { IsEmail, IsEnum, IsNotEmpty, IsOptional,  IsString } from "class-validator";

export enum Gender {
    MALE = 'MALE',
    FEMALE = 'FEMALE'
}

export class CreateUserRequest{
    @IsString({message: "externalUserId должно быть строкой"})
    @IsNotEmpty({message: 'externalUserId - обязательно для заполнения'})
    externalUserId: string;
    
    @IsString({message: "birthDate должно быть строкой"})
    @IsOptional()
    birthDate?: string;

    @IsEnum(Gender, {message: "gender должно быть MALE или FEMALE"})
    @IsOptional()
    gender?: Gender;
    
    @IsString({message: "lastName должно быть строкой"})
    @IsOptional()
    lastName?: string;
    
    @IsString({message: "firstName должно быть строкой"})
    @IsOptional()
    firstName?: string;
    
    @IsString({message: "patronymic должно быть строкой"})
    @IsOptional()
    patronymic?: string;
    
    @IsString({message: "phone должно быть строкой"})
    // @IsPhoneNumber("RU")
    @IsOptional()
    phone?: string;
    
    @IsString({message: "email должно быть строкой"})
    @IsEmail({}, {message: "email должен быть формата почтового адреса"})
    @IsOptional()
    email?: string;
}