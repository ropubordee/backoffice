import { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv'
import { UserPayload } from "../interfaces/authMiddlewareInterfaces";

dotenv.config()

export const  checkSignIn = (req : Request, res : Response , next : NextFunction) =>{
    try {
        const secret = process.env.TOKEN_SECRET
        if (!secret) {
            return res.status(500).json({ message: 'Server config .ENV error' });
        }
       const authHeader = req.headers['authorization']
        if(authHeader === undefined) return res.status(401).json({message : 'Authorization header is missing'})
            const token = authHeader.split(' ')[1]
        
        if(token === undefined) return res.status(401).json({message : 'Token not provided '})

        const result = jwt.verify(token,secret)
        if(result != undefined){
            next()
        }
    } catch (error) {
        const err = error as Error
        res.status(500).json({error : err.message})
    }
}

export const getUserId = (req : Request) : number  =>{
    try {
          const secret = process.env.TOKEN_SECRET
       if (!secret) throw new Error( 'Server config error' );
        const authHeader = req.headers['authorization']
        if(authHeader === undefined) throw new Error('No token provided');
            const token = authHeader.split(' ')[1];
       if (!token) throw new Error('Invalid token format');
        const result = jwt.verify(token,secret) as UserPayload
     

            return result.id
            
        
    } catch (error) {
       const err = error as Error
       throw new Error(err.message)
    }
}