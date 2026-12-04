import { createApp } from "./app";
import { env } from "./config/env";
import { logger } from "./lib/logger";

const server = createApp().listen(env.PORT,()=>logger.info(`Task app running in ${env.PORT}`));

function shutdown(signal:string){
    logger.info({signal},'shutting Down');
    server.close(()=>{
        logger.info('closed cleanly');
        process.exit(0);
        setTimeout(()=>process.exit(1),10000).unref();
    })
}
process.on('SIGINT',shutdown);
process.on('SIGTERM',shutdown);