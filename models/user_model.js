import mongoose from "mongoose"
const userSchema= mongoose.Schema({
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
     refreshToken:{
            type:String,
            required:false
        },  

},   { timestamps: true });


export default mongoose.model("User",userSchema)