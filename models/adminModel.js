import mongoose from "mongoose";


 const adminschema  = new mongoose.Schema({
    adminName:String,
    password:String,
    isBlocked:{
      type:Boolean,
      default:false
    }
 })

 const Admin = mongoose.model("Admins",adminschema);
 export default Admin