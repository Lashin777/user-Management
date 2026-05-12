import mongoose from "mongoose";


 const adminschema  = new mongoose.Schema({
    adminName:String,
    password:String
 })

 const Admin = mongoose.model("Admins",adminschema);
 export default Admin