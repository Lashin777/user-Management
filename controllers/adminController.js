import Admin from "../models/adminModel.js";
import User from "../models/userModel.js";
import { adminloginService } from "../service/adminService.js";
import { singupService } from "../service/userService.js";
import { validationSignup } from "../until/validation.js";

export function adminloginpage(req,res){
    if(!req.session.adminName){
        res.render('adminLogin')
    }else{
        res.redirect('/admin/home')
    }
}

export async function adminlogin(req,res) {
    const{adminName,password}=req.body;
    try{
        const admin = await adminloginService(adminName,password)
        req.session.adminName =admin.adminName;
        res.redirect('/admin/home')
    }catch(error){
        res.render('adminLogin',{error:error.message})
    }
    
}

export async function Adminhome(req,res){
        const search = req.query.search?.trim() || ''
        const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
        const filter = search
            ? {username:{$regex:escapedSearch,$options:'i'}}
            : {}
        const users = await User.find(filter)

        res.render('adminHome',{
            users,
            search,
            success:req.query.success
        })
}   

export function addUserPage(req,res){
    res.render('addUser')
}

export async function addUser(req,res){
    const username = req.body.username?.trim() || ''
    const password = req.body.password || ''
    const confirmpassword = req.body.confirmpassword || ''

    try{
        validationSignup(username,password,confirmpassword)
        await singupService(username,password)
        res.redirect('/admin/home?success=User added successfully')
    }catch(error){
        res.render('addUser',{
            error:error.message,
            username
        })
    }
}


export async function editUserPage(req,res){
    try{
        const user = await User.findById(req.params.id)

        if(!user){
            return res.redirect('/admin/home')
        }

        res.render('editUser',{user})
    }catch(error){
        res.redirect('/admin/home')
    }
}

export async function editUser(req,res){
    const username = req.body.username?.trim()

    try{
        const user = await User.findById(req.params.id)

        if(!user){
            return res.redirect('/admin/home')
        }

        if(!username){
            return res.render('editUser',{
                user,
                error:'Username is required'
            })
        }

        const existingUser = await User.findOne({
            username,
            _id:{$ne:user._id}
        })

        if(existingUser){
            return res.render('editUser',{
                user:{...user.toObject(),username},
                error:'Username already exists'
            })
        }

        user.username = username
        await user.save()
        res.redirect('/admin/home')
    }catch(error){
        res.redirect('/admin/home')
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
