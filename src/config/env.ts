import 'dotenv/config';
import process = require('node:process');
import {z} from 'zod';

const schema = z.object({
    NODE_ENV : z.enum(['development','test','production']).default('development'),
    PORT:z.coerce.number().int().positive(),
    LOG_LEVEL:z.enum(['fatal','error','info','warn','debug','trace']).default('info')
});

const parsed = schema.safeParse(process.env);
if(!parsed.success){
    process.stderr.write(`Invalid env: ${z.prettifyError(parsed.error)}`)
    process.exit(1)
}

export const env = parsed.data;