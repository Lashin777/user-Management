import User from '../models/userModel.js'

export function loginpage(req,res){
    res.render('login');
}
export function loginUser(req,res){
  console.log(req.body);
}

export function homePage(req,res){
  res.render('userHome')
}

export function signupUser(req,res){
      console.log(req.body)
}
export function signupPage(req,res){
  res.render('signup')
}