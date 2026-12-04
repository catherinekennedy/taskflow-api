import {Router} from 'express';
import { getHealth } from './heath.controller';

export const healthRouter = Router();

healthRouter.get('/',getHealth);