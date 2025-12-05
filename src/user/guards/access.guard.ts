import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";

@Injectable()
export class AccessGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const req = context.switchToHttp().getRequest();
        
        const user = req.user;
        const service_id = Number(req.params.serviceId);

        if (user.id !== service_id)
            throw new ForbiddenException();

        return true;
    }
}