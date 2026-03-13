import { verify } from "jsonwebtoken";
import cyrpto from "crypto"

export async function createAccount(req, res) {
    try {

        const token = crypto.randomBytes(32).toString("hex");

        console.log(token);
        const email = req.body.email.toLowerCase();
        // const userCheck =await users.findOne({ email:email })
        // if (userCheck) {
        //   return res.status(409).json({
        //     message: "Email already exists"
        //   });
        // }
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

}