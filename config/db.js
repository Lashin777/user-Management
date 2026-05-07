import mongoose from "mongoose";


    const url = "mongodb+srv://Lashindev:Lashin77@cluster0.llkomqp.mongodb.net/userManagement?appName=Cluster0"


async function connectDB(){
    try{
        await mongoose.connect(url);
        console.log("DB is connect")
    }
    catch(error){
        console.log(error)
    }
}

export default connectDB;