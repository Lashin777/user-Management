import Admin from "../models/adminModel.js";
import User from "../models/userModel.js";

export function adminloginpage(req,res){
    if(!req.session.adminName){
        res.render('adminLogin')
    }else{
        res.redirect('/admin/home')
    }
}

export async function adminlogin(req,res) {
    const{adminName,password}=req.body   
   const admin = await Admin.findOne({adminName});
   
   if(admin){
    if(password === admin.password){
        req.session.adminName = admin.adminName
        res.redirect('/admin/home')
    }else{
        res.render('adminLogin',{error:"Wrong password"})
    }
   }else{
    res.render('adminLogin',{error:"Admin not found"})
   }
}

export async function Adminhome(req,res){
    if(req.session.adminName){
        const users = await User.find()
        res.render('adminHome',{users})
    }else{
        res.redirect('/admin/login')
    }
}   


export function adminlogout(req,res){
    req.session.destroy(() => {
        res.redirect('/admin/login')
    })
}

export async function blockedUser(req,res){
    const userId = req.params.id

    await User.findByIdAndUpdate(userId,{
        isBlocked : true
    })

    res.redirect('/admin/home')
}

export async function unblockedUser(req,res){
    const userId = req.params.id

    await User.findByIdAndUpdate(userId,{
        isBlocked : false

    })

    res.redirect('/admin/home')
}
export async function deleteUser(req,res){
    const userId = req.params.id

    await User.findByIdAndDelete(userId)

    res.redirect('/admin/home')
}