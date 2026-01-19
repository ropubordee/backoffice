import pool from "../config/db";
import {User, Userinfo,} from "../models/UserModel";


export const Login = async (username : string,password : string)=>{
     const client = await pool.connect()

     const result = await client.query("SELECT id,username FROM users WHERE username = $1 AND password = $2 AND status = $3 LIMIT 1",[username,password,'use'])
     client.release()

    if ( result.rows.length === 0) return null

    const row = result.rows[0]
    console.log(row);

    return new User(row.id,row.username)
    
}
export const info = async (id : number)=>{
    const client = await pool.connect()
    const result = await client.query("SELECT name FROM users WHERE id = $1",[id])
    client.release()
     if ( result.rows.length === 0) return null
     const row = result.rows[0]
     
     return new Userinfo(row.name)
}
