import mongoose from "mongoose";
import dotenv, { config } from "dotenv"
dotenv .config()
const connectDB =async ()=>{
    try {
    await mongoose.connect(process.env.MONGODB_URL)
       console.log("db connected")
       
    } catch (error) {
        console.log("db error");
        
        
    }
} 

export default connectDB