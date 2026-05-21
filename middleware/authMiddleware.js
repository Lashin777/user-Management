 
 export async function userauth(req,res,next){
    if(req.session.username){
        const user = await User.findOne({username: req.session.username})
        next()
    }else{
        req.session.destroy()
        res.redirect('/user/login')
    } 
 }

