import { type CanActivate, type ExecutionContext } from "@nestjs/common";
export declare class AuthGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean;
}
