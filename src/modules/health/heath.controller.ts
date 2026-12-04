import type { Request,Response } from "express";
import { timeStamp } from "node:console";
import { uptime } from "node:process";

export function getHealth(req:Request,res:Response){
    res.json({
        status:"ok",
        uptime:Math.round(process.uptime()),
        timeStamp:new Date().toISOString()
    })
}