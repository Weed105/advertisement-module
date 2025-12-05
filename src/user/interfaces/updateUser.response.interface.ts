export interface UpdateUserResponse {
    externalUserId: string;
    adsModuleUserId: number;
    success: boolean;

    birthDate?: string;
    gender?: string;
    lastName?: string;
    firstName?: string;
    patronymic?: string;
    phone?: string;
    email?: string;
}