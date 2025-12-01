import  { Router } from "express"
import { Login, SignUp } from "../controllers/userController.js"

const router= new Router

router.post("/signup",SignUp)

router.post("/login",Login)

export default router