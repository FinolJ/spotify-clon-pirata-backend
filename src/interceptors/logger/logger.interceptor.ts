import {
  Injectable,
  CallHandler,
  NestInterceptor,
  ExecutionContext,
} from '@nestjs/common';

import { Observable } from 'rxjs';

import { tap } from 'rxjs/operators';

@Injectable()
export class LoggerInterceptor<T> implements NestInterceptor<T> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<T> {
    const request = context.switchToHttp().getRequest();

    const { method, url, body, headers } = request;

    const logLabel = `[REQUEST] ${method.toUpperCase()} ${url}`;

    console.group(logLabel);
    console.log('Headers:', headers);

    if (Object.keys(body).length) {
      console.log('Body:', body);
    }
    console.groupEnd();

    const startTime = Date.now();

    return next.handle().pipe(
      tap((data) => {
        const response = context.switchToHttp().getResponse();
        const statusCode = response.statusCode;

        const responseTime = Date.now() - startTime;
        const responseLabel = `[RESPONSE] ${statusCode} (${responseTime}ms)`;

        console.group(responseLabel);
        console.log('Response Body:', data);
        console.groupEnd();
      }),
    );
  }
}
