export function validationSignup(username,password,confirmpassword){
    if(username.length<5){
        throw new Error("it must be more 5 characters")
    }
    if(password.length<6){
        throw new Error("minimum 6 charcters ")
    }
    if(password !== confirmpassword){
            throw new Error("check your password")
    }
    if(!/[A-Z]/.test(password)){
        throw new Error("must contain one upper Case letter")
    }
    if(!/[0-9]/.test(password)){
        throw new Error("must contain one Number")
    }
    if(!/[!@#$%^&*]/.test(password)){
        throw new Error("must contain one Special character")
    }
}