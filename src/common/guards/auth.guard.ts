import {type CanActivate, type ExecutionContext, UnauthorizedException} from "@nestjs/common";

export class AuthGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest() as Request;

        const token = request.headers['authorization'];

        if(!token || !token.startsWith('Bearer ')) {
            throw new UnauthorizedException('Invalid Authorization Token');
        }

        return true
    }
}