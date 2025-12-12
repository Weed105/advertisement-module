import { createParamDecorator, ExecutionContext } from "@nestjs/common";

export const MyService = createParamDecorator((data : string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return data ? request.user?.[data] : request.user;
})