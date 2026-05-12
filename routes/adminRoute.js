import express from 'express'
import {adminlogin,adminloginpage,Adminhome, adminlogout} from '../controllers/adminController.js'
const routes = express.Router()


routes.get('/login',adminloginpage);
routes.post('/login',adminlogin);
routes.get('/home',Adminhome);
routes.post('/logout',adminlogout)

export default routes