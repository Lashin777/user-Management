export function adminAuth(req,res,next){
    if(req.session.adminName){
        next()
    }else{
        res.redirect('/admin/login')
    }
}
                               