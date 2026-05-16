import User from '../models/userModel.js'
import bcrypt from'bcrypt'

//loginPage
export function loginpage(req,res){
  if(!req.session.username){
    res.render('login');
  }else {
    res.redirect('/user/home')
  }
}

//loginUser
export async function loginUser(req,res){
  const{username,password}= req.body 
  const user = await User.findOne({username})
  if(user){
    if(user.isBlocked){
      return res.render('login',{
        error:"you are blocked by the Admin"
      })
    }
    const passwordMatched = await bcrypt.compare(password,user.password)
    if(passwordMatched){
      req.session.username = user.username 
      res.redirect('/user/home');
    }else {
      res.render("login",{error:"wrong password"})
    }
  }else{
    res.render('login',{error:"invalidate canditate"})
  }
}

//homepage
export function homePage(req,res){
    const username = req.session.username
      res.render('userHome',{username})
      
      res.redirect('/user/signup')

}

//singupUser
export async function signupUser(req,res){
      const{username,password}=req.body
      const existinguser = await User.findOne({username})
      if(existinguser){
        res.render('signup',{error:"user alredy exists"})
      }else {
            const hashedPassword = await bcrypt.hash(password,10);
            const user = new User({
              username,
              password:hashedPassword})
             await user.save()
            res.redirect('/user/login')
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
  req.session.destroy()
   res.redirect('/user/login')
 }