import {createParamDecorator, type ExecutionContext} from "@nestjs/common";

export const Host = createParamDecorator(
    (_: unknown, context: ExecutionContext) => {
        const request = context.switchToHttp().getRequest();

        return request.headers['host'];
    }
);