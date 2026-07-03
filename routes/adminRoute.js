import express from 'express'
import {adminlogin,adminloginpage,Adminhome, adminlogout,blockedUser,unblockedUser,deleteUser,editUserPage,editUser,addUserPage,addUser} from '../controllers/adminController.js'
import { adminAuth } from '../middleware/adminauthMiddleware.js';
const routes = express.Router()


routes.get('/login',adminloginpage);
routes.post('/login',adminlogin);
routes.get('/home',adminAuth,Adminhome);
routes.post('/logout',adminlogout)
routes.get('/add-user',adminAuth,addUserPage);
routes.post('/add-user',adminAuth,addUser);
routes.get('/edit/:id',adminAuth,editUserPage);
routes.post('/edit/:id',adminAuth,editUser);
routes.get('/block/:id',adminAuth,blockedUser);
routes.get('/unblock/:id',adminAuth,unblockedUser);
routes.get('/delete/:id',adminAuth,deleteUser);

export default routes
