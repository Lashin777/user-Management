import User from "../models/userModel.js";
 export async function userauth(req,res,next){
    if(req.session.username){
        const user = await User.findOne({username: req.session.username});

        if(!user){
            return req.session.destroy(()=>{
                res.redirect('/user/login')
            });
        }
        if(user.isBlocked){
            return req.session.destroy(()=>{
                res.redirect('/user/login')
            });
        }
        next()
    }else{
        res.redirect('/user/login')
    }
 }

