import Admin from "../models/adminModel.js";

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
        res.send("wrong admin")
    }
   }else{
    res.send("your not admin GET THE FUCK OUT OF HERER!!!!")
   }
}

export function Adminhome(req,res){
    if(req.session.adminName){

        res.render('adminHome')
    }else{
        res.redirect('/admin/login')
    }
}


export function adminlogout(req,res){
    
}