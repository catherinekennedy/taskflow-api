import express from 'express';
import { healthRouter } from './modules/health/health.route';
import { notFound } from './middleware/notFound';
import { ErrorHandler } from './middleware/errorHandler';
import { pinoHttp } from 'pino-http';

export function createApp(){
    const app = express();

    app.use(express.json());

    app.use('/health',healthRouter);
    app.get('/boom',()=>{ throw new Error('kabbom')})

    app.use(notFound);
    app.use(ErrorHandler);
    return app;
}

