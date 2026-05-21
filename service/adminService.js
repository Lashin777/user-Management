import Admin from "../models/adminModel.js";
import bcrypt from 'bcrypt';

export async function adminloginService(adminName,password){
    const admin = await Admin.findOne({adminName});

    if(admin){
        if(password === admin.password){
            return admin; 
        }else{
            throw new Error("wrong password");
        }  

    }else{
        throw new Error("admin found out")
    }
}