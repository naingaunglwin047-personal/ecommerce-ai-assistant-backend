// http-exception.filter.ts
import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { QueryFailedError } from 'typeorm';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';

    // Handle TypeORM Database Errors
    if (exception instanceof QueryFailedError) {
      const dbError = exception as any;

      if (dbError.code === '23505') {
        status = HttpStatus.CONFLICT;

        // Postgres detail looks like: "Key (name)=(Nike) already exists."
        // Or it might contain the table name in dbError.table
        const entityName = dbError.table || 'Record';

        const formattedEntity =
          entityName.charAt(0) + entityName.slice(1).replace(/s$/, '');

        message = `${formattedEntity} already exists.`;
      }
    }
    // Handle Standard NestJS HttpExceptions (like 404, 400)
    else if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse() as any;
      message = res.message || exception.message;
    }

    response.status(status).json({
      success: false,
      statusCode: status,
      message: message,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}
