import { Router } from "express";
import userController from '../controllers/users.controller.js'
import validation from "../middleware/validations.js";
const router = Router()

router
    .post("/api/register",validation,userController.register)
    .post("/api/login",validation,userController.login)
    

export default router    