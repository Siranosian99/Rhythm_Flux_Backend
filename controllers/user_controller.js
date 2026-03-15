import  verify from "jsonwebtoken";
import crypto from "crypto"
import users from "../models/user_model.js"
import bcrypt from 'bcryptjs'
import  jwt from "jsonwebtoken";
import { mailSender } from "../utils/mailer.js";

export async function createAccount(req, res) {
      const email = req.body.email.toLowerCase();
    try {

        const token = crypto.randomBytes(32).toString("hex");
    

        console.log(token);
      
        const userCheck =await users.findOne({ email:email })
        if (userCheck) {
          return res.status(409).json({
            message: "Email already exists"
          });
        }
        const newUser = await users.create({
            email: email,
            password: req.body.password,
            verifyToken: token,
            refreshToken: "refreshed Token",
            createdAt: Date.now(),
        })

        res.status(201).json({
            newUser, message: 'User Created Succsesfully'
        })
    } catch (error) {
        return res.status(500).json(
            {
                message: `Error Can't Create Account:${error}`
            }
        )
    }
}

// export async function getUser(req, res) {
//     try {
//         if () { }
//         else { }
//     } catch (error) {

//     }

// }
export async function loginUser(req,res) {
    try {
            const email = req.body.email
         const password = req.body.password
        const user=await users.findOne({ email: email });
          const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if(!user || user.isVerified === false || !isPasswordCorrect){
            res.status(401).json({
            messaage:"User Not Found Token is Invalid or Password is Incorrect...."
        })
        }
           const accessToken = jwt.sign(
      {
        _id: user._id,
        email: user.email,
        password:user.password,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1m"
      }
    );
    //     if (!isPasswordCorrect) {
    //   return res.status(401).json({
    //     message: "Password is Incorrect"
    //   });
    // }

        // res.status(200).json({
        //     message:"Login Completed",
        //     toekn:`Your login Token:${accessToken}`
        // })
               res.status(200).json({
      message: "Login successful",
      accessToken,
    //   refreshToken,
      user
    });
    console.log(JSON.stringify(user)) 
    } catch (error) {
        return res.status(500).json(
            {
                message: `Error Can't Login Account:${error}`
            }
        )
    }
    
}
export async function verifyEmail(req,res){
    const token = req.body.verifyToken;
    const user= await users.findOne({
        verifyToken:token
    })
    if(!user){
        res.status(400).json({
            messaage:"User Not Found Token is Invalid"
        })
        mailSender();
    }
     user.isVerified=true;
        user.verifyToken=null;
        await user.save();
        res.status(200).json({
        message:"Email verified successfully"
        })

}
// export async function updateUser(req, res) {
//     try {
//         if () { }
//         else { }
//     } catch (error) {

//     }

// }
// export async function deleteUser(req, res) {
//     try {
//         if () { }
//         else { }
//     } catch (error) {

//     }

// }