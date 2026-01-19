import express from 'express'

import * as UserController from "../controllers/UserController"
import {checkSignIn} from "../middlewares/authMiddleware"

const router = express.Router()

router.post('/signin',UserController.SignIn)
router.get('/info', checkSignIn ,UserController.info)


export default router