import { verify } from "jsonwebtoken";
import users from "../../models/user_model.js"
export async function createUser(req,res) {
    try {
        if(req.body.email && req.body.password){
            const user=users.create({
                email:req.body.email,
                password:req.body.password
            })
              const token = jwt.sign(
    {id:user._id},
    process.env.JWT_SECRET,
    {expiresIn:"1h"}
  );

  const transporter = nodemailer.createTransport({
    service:"gmail",
    auth:{
      user:process.env.EMAIL,
      pass:process.env.EMAIL_PASS
    }
  });
    const link = `http://localhost:3000/verify-email?token=${token}`;

  await transporter.sendMail({
    from:process.env.EMAIL,
    to:email,
    subject:"Verify your email",
    html:`Click here to verify: <a href="${link}">Verify Email</a>`
  });

            res.status(201).json(creatnewUser);
            console.log("User Created Succsesfully")

        }
        else{
            res.status(400);
            console.log("Something went wrong")
        }
    } catch (error) {
          console.log("Can't Creating Account:", error)
        res.status(500).json({
            messages: error.message
        })
    }
    
}

export async function getUser(req,res) {
    try {
        
        if(req.user._id.toString()){
            const userId = req.user._id.toString();
        const userTasks = await tasks.find({ userId }).lean();
        res.status(200).json(userTasks)
        console.log(`Getted User Succesfully`)
        }
        else{
            res.status(400).json({
                message:"Can't Get The User Now"
            })
        }
    } catch (error) {
        res.staus(500).json({
            message:`Error in Get Service :${error}`
        })
    }
    
}

export async function updateUser(req,res) {
    try {
        if(req.params.id.toString()){
            const updatedUser={
                email:req.body.email,
                password:req.body.password,
            }
            const user=updatedUser.findOneAndUpdate({_id:req.params.id})
            updateUser,
            res.status(200).json(user)
            console.log(
                    "Updated User Succsesfully"
            )
        }
        else{
            res.status(400).json("Can't Update User Right Now...")
        }
    } catch (error) {
        res.status(500).json({
            message:`Update Server Error:${error}`
        })
    }
    
}
export async function deleteUser(req,res) {
    try {
        if(req.params.id.toString()){
         const user =await users.findOneAndDelete({ _id: req.params.id.toString(), userId: req.user._id.toString()})
          res.status(200).json({
            user,
            message: "User deleted Successfully",   
          })
        }
        else{
            res.status(400).json({
               message: "Can't Delete The User"
            })
        }
    } catch (error) {
        res.status(500).json({
            message:`Error in Delete User ${error}`
        })
    }
    
}
export async function verifyEmail(req,res) {
    try {
      const {token} = req.query;

  const decoded = jwt.verify(token,process.env.JWT_SECRET);

  const user = await User.findById(decoded.id);

  user.isVerified = true;

  await user.save();

  res.send("Email verified Successfully");  
    } catch (error) {
        res.status()
    }
}