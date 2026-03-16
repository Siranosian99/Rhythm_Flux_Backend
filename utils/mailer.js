import e from "express";
import fs from 'fs'
import nodemailer from "nodemailer"
import users from "../models/user_model.js"
export async function mailSender(email,token){
    try {
         const user=await users.findOne({ email: email });
         console.log(user)
        let htmlS = fs.readFileSync("./utils/email.html", "utf8");
         const VERIFY_LINK = `http://localhost:3000/userAuth/verify?token=${token}`;
             htmlS = htmlS.replace("{{VERIFY_LINK}}", VERIFY_LINK);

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
          console.log("Mail sended");
    } catch (error) {
         console.log("MAIL ERROR Didnt send:", error);
    }
}



