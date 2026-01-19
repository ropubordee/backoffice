import { Request,Response } from "express";
import * as productService from "../services/ProductService"
import { UploadedFile } from "express-fileupload";
import path from "path";
export const createProduct = async (req : Request, res : Response) : Promise<void>=>{
    
    const {name,cost,price,img} = req.body
    try {
        const product = await productService.createProduct(name,cost,price,img)
        res.status(201).json({
            message : 'success',
            product : product})
    } catch (error) {
    const err = error as Error
    res.status(500).json({error : err.message})
    }
}

export const listProduct = async (req : Request,res : Response) : Promise<void> =>{
    try {
        const product = await productService.listProduct()
        res.status(200).json({reslts : product})
    } catch (error) {
        const err = error as Error
        res.status(500).json({message : err.message})
    }
}


export const updateProduct = async(req:Request , res : Response) : Promise<void> =>{
    if(!req.params.id){
    res.status(400).json({message : "ID is required"})
        return
    }
    const id = parseInt(req.params.id)
    const  {name,cost,price,img} = req.body

    try {
        const product = await productService.UpdateProduct(id,name,cost,price,img)
        res.status(200).json({message : 'success',product : product})
    } catch (error) {
        const err = error as Error
        res.status(500).json({message : err.message})
    }
}

export const removeProduct = async (req : Request,res : Response) : Promise<void> =>{
    if(!req.params.id){
        res.status(400).json({message : "ID is required"})
        return 
    }
     const id = parseInt(req.params.id)
     try {
        const product = await productService.removeProduct(id)
        res.status(200).json({message : 'success',product : product})
     } catch (error) {
        const err = error as Error
        res.status(500).json({ message : err.message})
     }
}

    export const uploadFileProductController = async (req:Request,res:Response) =>{
        try {
        if (!req.files || !req.files.img) {
                return res.status(400).send("No file uploaded");
            }
            const img = req.files.img as UploadedFile
            
            const arrFileName = img.name.split('.')
            if (arrFileName.length === 1) {
              return res.status(400).json({message :"Invalid file format"});
            }

            if (img.size > 2 * 1024 * 1024) {
            return res.status(400).json({ message: "File size must not exceed 2MB." });
        }
            
            const myDate = new Date()
            const y = myDate.getFullYear()
            const m = myDate.getMonth() +1
            const d = myDate.getDate()
            const h = myDate.getHours()
            const mi = myDate.getMinutes()
            const s = myDate.getSeconds()
            const ext = arrFileName[arrFileName.length - 1]
            
            const newName = `${y}-${m}-${d}-${h}${mi}${s}.${ext}`
            const uploadPath : string = path.join(__dirname, '../../uploads', newName);
            await productService.UploadFileProductService(img,uploadPath)
            res.status(200).json({message : "Upload successfully",fileName : newName})
        } catch (error) {
            const err = error as Error
            res.status(500).json({message : err.message})
        }
    }
