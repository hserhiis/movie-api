import {CallHandler, ExecutionContext, HttpStatus, Injectable, NestInterceptor} from "@nestjs/common";
import {map, Observable} from "rxjs";


@Injectable()
export class ResponseInterceptor implements NestInterceptor {
    intercept(
        context: ExecutionContext,
        next: CallHandler<any>
    ): Observable<any> {
        return next.handle().pipe(
            map((data) => ({
                status: HttpStatus.OK,
                data
            }))
        )
    }
}