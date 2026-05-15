
import {type ExceptionFilter, Catch, type ArgumentsHost, HttpException, Logger} from '@nestjs/common';
import type { Request, Response } from 'express';
import {logger} from "../middlewares/logger.middleware";

@Catch(HttpException)
export class AllExceptionsFilter implements ExceptionFilter {
    private readonly logger = new Logger(AllExceptionsFilter.name);
    catch(exception: HttpException, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>() as Response;
        const request = ctx.getRequest<Request>() as Request;
        const status = exception.getStatus();
        const message = exception.message;

        this.logger.error(message);

        response
            .status(status)
            .json({
                statusCode: status,
                message: message,
                timestamp: new Date().toISOString(),
                path: request.url,
            });
    }
}
