import express from 'express'
import {adminlogin,adminloginpage,Adminhome, adminlogout,blockedUser,unblockedUser,deleteUser} from '../controllers/adminController.js'
const routes = express.Router()


routes.get('/login',adminloginpage);
routes.post('/login',adminlogin);
routes.get('/home',Adminhome);
routes.post('/logout',adminlogout)
routes.get('/block/:id',blockedUser);
routes.get('/unblock/:id',unblockedUser);
routes.get('/delete/:id',deleteUser);

export default routes