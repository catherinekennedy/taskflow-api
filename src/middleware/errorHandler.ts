import  {Request,Response,NextFunction, ErrorRequestHandler} from 'express';
import { AppError } from '../errors/AppError';
import { error } from 'node:console';

export const ErrorHandler: ErrorRequestHandler = (err,req,res,_next)=>{
    if(err instanceof AppError){
        res.status(err.status).json({error:{code:err.code,message:err.message}})
        return;
    }
    // req.log.error({err},'unhandled error');
    res.status(500).json({error:{code:"INTERNAL",message:`something went wrong`,requestID:req.id}})
};