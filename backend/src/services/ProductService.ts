import { UploadedFile } from "express-fileupload";
import pool from "../config/db";
import { ProductType } from "../interfaces/ProductInterface";
import { Product } from "../models/ProductModel";


export const createProduct = async (name : string,cost : number,price : number, img : string) : Promise<ProductType>=>{
     const client = await pool.connect()

     const result = await client.query("INSERT INTO products (name,cost,price,img) VALUES ($1,$2,$3,$4) RETURNING * ",[name,cost,price,img])
     client.release()
     const row = result.rows[0]
     return new Product (
       row.id,
       row.name,
       row.cost,
       row.price,
       row.img
     )
}

export const listProduct = async() =>{
  const client = await pool.connect()
  const result = await client.query("SELECT * FROM products WHERE status = $1 ORDER BY id DESC",['use'])
  client.release()

  return result.rows.map(row => new Product(row.id,row.name,row.cost,row.price,row.img) )
}


export const UpdateProduct = async (id : number,name : string,cost : number, price : number, img :string)=>{
  const client = await pool.connect()
  const result = await client.query("UPDATE products SET name = $1 , cost = $2 , price = $3 ,img = $4 WHERE id = $5 RETURNING * ",[name,cost,price,img,id])
  client.release()
  
    if(result.rows.length === 0) {
     throw new Error(`Product with id ${id} not found`)
  }
  const row = result.rows[0]

  return new Product(row.id,row.name,row.cost,row.price,row.img)
}

export const removeProduct = async (id : number) : Promise<ProductType> =>{
  const client = await pool.connect()
  const result = await client.query("UPDATE products SET status = $1 WHERE id = $2 RETURNING *",['delete',id])
  client.release()
    if(result.rows.length === 0) {
     throw new Error(`Product with id ${id} not found`)
  }
  const row = result.rows[0]
  return new Product(row.id,row.name,row.cost,row.price,row.img)
}

export const UploadFileProductService = async (file : UploadedFile,uploadPath : string) : Promise <void> =>{
  await file.mv(uploadPath)
}