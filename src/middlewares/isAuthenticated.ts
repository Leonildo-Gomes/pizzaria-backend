
import { NextFunction, Request, Response } from "express";
import { verify } from "jsonwebtoken";


interface Payload {
    sub: string;
}
export function isAuthenticated(request: Request, response: Response, next: NextFunction) {
     //receber token
    const  authorization = request.headers.authorization;
   
    if (!authorization) {
        return response.status(401).end();
    }
    const [, token] = authorization.split(" ");
    
    try {
        // validar token
        const { sub } = verify(token, process.env.JWT_SECRET) as Payload;
        // recuperar o Id do token e colocar dentro de uma variavel do request
        request.user_id = sub;
        return next();
    } catch (err) {
        return response.status(401).end();
    }     
}

