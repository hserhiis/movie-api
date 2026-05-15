import {Injectable, NestMiddleware} from "@nestjs/common";
import {NextFunction} from "express";


export function logger(req: Request, res: Response, next: NextFunction) {
    console.log(req.headers);
    next()
}