import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config();

export async function connectDB(){
    try {
       await mongoose.connect(process.env.DB_URL);
        console.log("Mongo Started Server:✅")
     
    } catch (error) { 
        console.log(`MongoDB error:${error}`)   
    }
   

}