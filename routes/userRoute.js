import express from "express";
import { homePage, loginUser,loginpage, signupPage, signupUser, userlogout } from "../controllers/userController.js";
import { userauth } from "../middleware/authMiddleware.js";

const router = express.Router()

router.get('/login',loginpage)
router.post('/login',loginUser)
router.get('/signup',signupPage)
router.post('/signup',signupUser)
router.get('/home',userauth,homePage)
router.post('/logout',userlogout)



export default router