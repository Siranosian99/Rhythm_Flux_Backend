import  verify from "jsonwebtoken";
import crypto from "crypto"
import users from "../models/user_model.js"
import bcrypt from 'bcryptjs'
import  jwt from "jsonwebtoken";
import nodemailer from "nodemailer"
import fs from "fs"
import { mailSender } from "../utils/mailer.js";

export async function createAccount(req, res) {
      const email = req.body.email.toLowerCase();
    try {

        const token = crypto.randomBytes(32).toString("hex");
    

        console.log(token);
      
        const userCheck =await users.findOne({ email:email })
          let htmlS = fs.readFileSync("./utils/email.html", "utf8");
         const VERIFY_LINK = `http://localhost:3000/verify-email?token=${token}`;
             htmlS = htmlS.replace("{{VERIFY_LINK}}", VERIFY_LINK);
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
       let mailTransporter =
    nodemailer.createTransport(
        {
            service: 'gmail',
             port: 465,
   secure: true,
            auth: {
                user: 'aleppo.vs2@gmail.com',
                pass: 'yltovszroyubeowm'
            }
        }
    );

let mailDetails = {
    from: 'aleppo.vs2@gmail.com',
    to: 'siranos1999@gmail.com',
    html:htmlS
};

mailTransporter
    .sendMail(mailDetails,
        function (err, data) {
            if (err) {
                console.log(`Error Occurs:${err}`);
            } else {
                console.log('Email sent successfully');
            }
        });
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
        const verifyToken=user.verifyToken
          const isPasswordCorrect = await bcrypt.compare(password, user.password);
          if (!user.isVerified) {
            // Kullanıcı daha önce verify edilmemişse mail gönder
          await  mailSender();
}
        // if(!user || user.isVerified === false || !isPasswordCorrect){
        //     res.status(401).json({
        //     messaage:"User Not Found Token is Invalid or Password is Incorrect...."
        // })
        // }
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
      verifyToken,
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
            messaage:"User Not Found..."
        })}
    if(!token)return  res.status(400).json({
            messaage:"Token is Invalid..."
        })
        
     user.isVerified=true;
        user.verifyToken=null;
        await user.save();
         res.send(`
      <h2>Email verified successfully!</h2>
      <p>You can now login to the app.</p>
    `);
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