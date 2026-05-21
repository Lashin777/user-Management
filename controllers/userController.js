import {loginService, singupService} from'../service/userService.js'
import { validationSignup } from '../until/validation.js';

//loginPage
export function loginpage(req,res){
  if(!req.session.username){
    res.render('login',{success:req.query.success});
  }else {
    res.redirect('/user/home')
  }
}

//loginUser
export async function loginUser(req,res){
  const{username,password}= req.body 
   try{
    await loginService(username,password);
    req.session.username = username
    res.redirect('/user/home')
   }catch(error){
      res.render('login',{error:error.message})
   }
}

//homepage
export function homePage(req,res){
    const username = req.session.username
      res.render('userHome',{username})
}

//singupUser
export async function signupUser(req,res){
      const{username,password,confirmpassword}=req.body
      try{
        validationSignup(username,password,confirmpassword);
        await singupService(username,password)
          res.redirect('/user/login?success=you have created a accounte now login')

      }catch(error){
        res.render('signup',{error:error.message})
      }

}
//singupPage
export function signupPage(req,res){
  if(!req.session.username){
      res.render('signup')
  }else{
    res.redirect('/user/home')
  }
}
//userLogout
export function userlogout(req,res){
  req.session.destroy(()=>{
    res.redirect('/user/login?success=you have me loggedOut')
  })
   
 }