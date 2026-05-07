import express from "express";
import { homePage, loginUser,loginpage, signupPage, signupUser } from "../controllers/userController.js";


const router = express.Router()

router.get('/login',loginpage)
router.post('/login',loginUser)
router.get('/signup',signupPage)
router.post('/sign',signupUser)
router.get('/home',homePage)



export default router