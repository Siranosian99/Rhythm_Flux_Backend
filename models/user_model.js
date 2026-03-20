import mongoose from "mongoose"
import  jwt from "jsonwebtoken";
import bcrypt from 'bcryptjs'

const userSchema= mongoose.Schema({
    googleId:{
        type:String,
        required:false
    },
    email:{
        type:String,
        required:false
    },
    password:{
        type:String,
        required:false
    },
    verifyToken:
    {type:String,
      required:false,
    },
     refreshToken:{
            type:String,
            required:false
        },  
            accessToken:{
            type:String,
            required:false
        },  
          isVerified: {
    type: Boolean,
    default: false
  },

  createdAt:{
    type:String,
    required:false
  }

},   { timestamps: true });

userSchema.index({email:1},{unique:true});
userSchema.pre("save",async function hashPassword() {
  if (!this.isModified("password")) return;
      const saltRounds = 10;
      this.password = await bcrypt.hash(this.password, saltRounds);
     
});

export default mongoose.model("users",userSchema)


