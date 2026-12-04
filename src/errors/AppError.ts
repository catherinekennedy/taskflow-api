import { logger } from "../lib/logger";

export class AppError extends Error{
    constructor(public readonly status:number, public readonly code:string,message:string){
        logger.info(`${code} ${status} ${message}`)
        super(message);
        this.name= new.target.name;
    }
}

export class NotFoundError extends AppError{
    constructor(code = 'NOT_FOUND',message ="Resource not Found"){
        super(404,code,message);
    }
}