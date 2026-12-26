import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus, NotFoundException } from "@nestjs/common";
import { types } from "util";

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
    
    catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        

        const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
        const exceptionResponse = exception instanceof HttpException ? exception.getResponse() : "Internal Server Error";
        const message = typeof exceptionResponse === 'string'? exceptionResponse : 
        'message' in exceptionResponse ? String(exceptionResponse.message) : exception.message;
        
        const errors = typeof exceptionResponse === "string" ? exceptionResponse :  
        'error' in exceptionResponse ? String(exceptionResponse.error) : exception.error
        // console.log('~@@ PRINTER: >>> ', exception)
        response.status(status).json({
            success: false,
            statusCode: status,
            message,
            data: null,
            errors: errors
        })
    }
    
}