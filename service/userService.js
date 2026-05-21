import User from "../models/userModel.js";
import bcrypt from'bcrypt'

//signupService
export async function singupService(username,password){
    const exsistingUser = await User.findOne({username});

    if(exsistingUser){
        throw new Error("user alredy exists")
    }else {
        const hashedPassword = await bcrypt.hash(password,10);
        const user = new User({username,password:hashedPassword});

        await user.save();
        return user
    }

}

//loginService
export async function loginService(username,password){
    const user = await User.findOne({username});
     if(user){
        if(user.isBlocked){
            throw new Error("your blocked by the Admin")
        }
        const passwordMatched = await bcrypt.compare(password,user.password);
        if(passwordMatched){
            return user;
        }else{
            throw new Error("check your password");
        }
    }else{
        throw new Error("User is not found")
    }
}