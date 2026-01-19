import { Request, Response } from "express";
import jwt from 'jsonwebtoken';
import * as userService from '../services/UserService';

import dotenv from 'dotenv'
import { getUserId } from "../middlewares/authMiddleware";
dotenv.config()
export const SignIn = async (req: Request, res: Response) => {

    try {

        const {username,password} = req.body
        if (!username || !password) {
            return res.status(400).json({ message: 'Username Or password are required' });
        }
        const user = await userService.Login(username,password)

        if(!user) {
            return res.status(401).json({message : 'unauthorized'})
        }
        const secret = process.env.TOKEN_SECRET
        if(!secret) return res.status(500).json({message : 'Server config .ENV error'})
        
        if(user != null){
            const payload = {
                id : user.id,
                username :  user.username
            }
            const token = jwt.sign(payload,secret,{expiresIn : '30d'})
              res.status(200).json({message : "Login Success",token : token})
        }

  
    } catch (error) {
    const err  = error as Error
    res.status(500).json({message : err.message})
    }
};

export const info = async(req: Request,res : Response)=>{
    try {
        const id = getUserId(req)
        if(id === undefined) return res.status(401).json({ message: "Unauthorized: Invalid token" });
        const userId = await userService.info(id)
        console.log(userId);
        
        res.status(200).json({result : userId})
        
    } catch (error) {
        const err = error as Error
        res.status(500).json({error : err.message})
    }
}

