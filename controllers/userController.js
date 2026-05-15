import User from '../models/userModel.js'

export function loginpage(req,res){
  if(!req.session.username){
    res.render('login');
  }else {
    res.redirect('/user/home')
  }
    
}
export async function loginUser(req,res){
  const{username,password}= req.body

  const user = await User.findOne({username})
  if(user){
    if(user.isBlocked){
      return res.render('login',{
        error:"you are blocked by the Admin"
      })
    }
    if(password === user.password){
      req.session.username = user.username 
      res.redirect('/user/home');
    }else {
      res.render("login",{error:"wrong password"})
    }
  }else{
    res.render('login',{error:"invalidate canditate"})
  }
}

export function homePage(req,res){
  if(req.session.username){
    const username = req.session.username
      res.render('userHome',{username})
  }else {
    res.redirect('/user/signup')
  }
}


export async function signupUser(req,res){
      const{username,password}=req.body
      const existinguser = await User.findOne({username})
      if(existinguser){
        res.render('signup',{error:"user alredy exists"})
      }else {
            
            const user = new User({username,password})
             await user.save()
            res.redirect('/user/login')
      }



}

export function signupPage(req,res){
  if(!req.session.username){
      res.render('signup')
  }else{
    res.redirect('/user/home')
  }
}

export function userlogout(req,res){
  req.session.destroy()
   res.redirect('/user/login')
 }