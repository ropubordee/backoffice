import express from 'express'
import {checkSignIn} from "../middlewares/authMiddleware"
import * as productController from "../controllers/ProductController"

const router = express.Router()

router.post('/create',productController.createProduct)
router.post('/upload',productController.uploadFileProductController)
router.get('/list',productController.listProduct)
router.put('/update/:id',productController.updateProduct)
router.delete('/remove/:id',productController.removeProduct)

export default router