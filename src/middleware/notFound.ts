import type {Request,Response,NextFunction} from 'express';
import { NotFoundError } from '../errors/AppError';

export function notFound(req:Request,_res:Response,next:NextFunction){
    next(new NotFoundError('ROUTE_NOT_FOUND',`Rote  ${req.method} ${req.originalUrl} not found`))
}