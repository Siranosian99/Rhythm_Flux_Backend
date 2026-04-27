import verify from "jsonwebtoken";
import crypto from "crypto";
import users from "../models/user_model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import scores from "../models/score_model.js";
import { mailSender } from "../utils/mailer.js";

export async function createAccount(req, res) {
  const email = req.body.email.toLowerCase();
  try {
    const token = crypto.randomBytes(32).toString("hex");

    const userCheck = await users.findOne({ email: email });

    if (userCheck) {
      return res.status(409).json({
        message: "Email already exists",
      });
    }
    const newUser = await users.create({
      email: email,
      password: req.body.password,
      verifyToken: token,
      createdAt: Date.now(),
    });
    await mailSender(email, token);
    res.status(201).json({
      newUser,
      message: "User Created Succsesfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: `Error Can't Create Account:${error}`,
    });
  }
}

export async function loginUser(req, res) {
  try {
    const email = req.body.email;
    const password = req.body.password;
    const user = await users.findOne({ email: email });
    if (!user) {
      res.status(404).json({
        messaage: "User Not Found.",
      });
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      res.status(401).json({
        messaage: "Password is Incorrect....",
      });
    }
    const token = user.verifyToken;

    // if (!user.isVerified) {
    //   await mailSender(email, token);
    // }
    // if(user.isVerified === false || !isPasswordCorrect){
    //     res.status(401).json({
    //     messaage:"Token is Invalid or Password is Incorrect...."
    // })
    // }
    const accessToken = jwt.sign(
      {
        _id: user._id,
        email: user.email,
        isVerified: user.isVerified,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1m",
      },
    );
    const refreshToken = jwt.sign(
      {
        _id: user._id,
        email: user.email,
        isVerified: user.isVerified,
      },
      process.env.REFRESH_KEY,
      {
        expiresIn: "7d",
      },
    );
    user.accessToken = accessToken;
    user.refreshToken = refreshToken;
    await user.save();

    // res.status(200).json({
    //     message:"Login Completed",
    //     toekn:`Your login Token:${accessToken}`
    // })
    res.status(200).json({
      message: "Login successful",
      token,
      accessToken,
      refreshToken,
      user,
    });
  } catch (error) {
    return res.status(500).json({
      message: `Error Can't Login Account:${error}`,
    });
  }
}

export async function verifyEmail(req, res) {
  try {
    const token = req.query.token;
    console.log(`Received token: ${token}`);

    if (!token) {
      return res.status(400).send("<h2>Token is missing or invalid.</h2>");
    }

    const user = await users.findOne({ verifyToken: token });

    if (!user) {
      return res.status(400).send("<h2>User not found or token invalid.</h2>");
    }

    user.isVerified = true;
    user.verifyToken = null;
    await user.save();

    res.send(`
      <html>
        <body style="text-align:center; font-family:sans-serif;">
          <h2>Email verified successfully!</h2>
          <p>You can now login to the app.</p>
        </body>
      </html>
    `);
  } catch (error) {
    console.log("VerifyEmail ERROR:", error);
    res.status(500).send("<h2>Server error. Please try again.</h2>");
  }
}

export async function refreshToken(req, res) {
  try {
    const { refreshToken } = req.body;
    ``;

    if (!refreshToken) {
      return res.status(400).json({ message: "Refresh token required" });
    }

    const decoded = jwt.verify(refreshToken, process.env.REFRESH_KEY);

    const user = await users.findOne({ refreshToken });

    if (!user) {
      return res.status(401).json({ message: "Refresh token not valid" });
    }

    const accessToken = jwt.sign(
      {
        _id: decoded._id,
        email: decoded.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1m" },
    );

    console.log(`Refreshed TOKEN: ${accessToken}`);

    res.status(200).json({
      message: "Access token refreshed successfully",
      accessToken,
      refreshToken,
      user: {
        userId: user.userId,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(401).json({
      message: "Invalid or expired refresh token",
      error: error.message,
    });
  }
}

export async function getUser(req, res) {
  try {
    const user = await users.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User fetched successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching user",
      error: error.message,
    });
  }
}
export async function saveScore(req, res) {
  try {
    const userId = req.user._id;

    if (!userId) {
      return res.status(404).json({
        message: "User Id not found",
      });
    }
    const userScore = await scores.findOneAndUpdate(
      { userId },
      { $push: { scores: req.body.score } },
      { returnDocument: "after", upsert: true },
    );
    res.status(200).json({
      message: "Score fetched successfully",
      userScore,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Saving Score",
      error: error.message,
    });
  }
}
export async function getScores(req, res) {
  try {
    const userId = req.user._id;
    const user = await users.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    const userScores = await scores.findOne({ userId });
    res.status(200).json({
      message: "Scores fetched successfully",
      userScores,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching scores",
      error: error.message,
    });
  }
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

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
// eyJfaWQiOiI2OWJkYTc5ZGMzNjM3NWFlM2E5MGZhMDciLCJlbWFpbCI6InNpcmFub3MxOTk5QGdtYWlsLmNvbSIsImlhdCI6MTc3NDA4ODM2MywiZXhwIjoxNzc0MDg4OTYzfQ.
// Kz9FHvP1uMP9BOx93yT9Odx9ZY1d3EFGztzjK4jr7og

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
// eyJfaWQiOiI2OWJkYTc5ZGMzNjM3NWFlM2E5MGZhMDciLCJlbWFpbCI6InNpcmFub3MxOTk5QGdtYWlsLmNvbSIsImlzVmVyaWZpZWQiOmZhbHNlLCJpYXQiOjE3NzQwODYyMzcsImV4cCI6MTc3NDA4NjI5N30.
// iQXuIxbiHMgsr1lGk24EG0zEKa71KG-X2zVLj3WqsY0

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
// eyJfaWQiOiI2OWJkYTc5ZGMzNjM3NWFlM2E5MGZhMDciLCJlbWFpbCI6InNpcmFub3MxOTk5QGdtYWlsLmNvbSIsImlzVmVyaWZpZWQiOmZhbHNlLCJpYXQiOjE3NzQwODg5MjIsImV4cCI6MTc3NDA4ODk4Mn0.
// i9skIlHYEV0x46MKQ9X1QNw1_Bnaj3fEm2T2Ng-_CIY

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
// eyJfaWQiOiI2OWJkYTc5ZGMzNjM3NWFlM2E5MGZhMDciLCJlbWFpbCI6InNpcmFub3MxOTk5QGdtYWlsLmNvbSIsImlzVmVyaWZpZWQiOmZhbHNlLCJpYXQiOjE3NzQwODg5MjIsImV4cCI6MTc3NDA4ODk4Mn0.
// i9skIlHYEV0x46MKQ9X1QNw1_Bnaj3fEm2T2Ng-_CIY

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
// eyJfaWQiOiI2OWJlNzRiYmIxMjBiYWQ4NjljNGYyMjY
// iLCJlbWFpbCI6InNpcmFub3MxOTk5QGdtYWlsLmNvbSIsImlzVmVyaWZpZWQiOmZhbHNlLCJpYXQiOjE3NzQwODk0MTEsImV4cCI6MTc3NDA4OTQ3MX0.
// HURWieO_w9wGHpvzt-B3f9WsThh5gmo6Gfu_bTdHNjE

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWJlNzRiYmIxMjBiYWQ4NjljNGYyMjYiLCJlbWFpbCI6InNpcmFub3MxOTk5QGdtYWlsLmNvbSIsImlzVmVyaWZpZWQiOmZhbHNlLCJpYXQiOjE3NzQwODk0MTEsImV4cCI6MTc3NDA4OTQ3MX0.HURWieO_w9wGHpvzt-B3f9WsThh5gmo6Gfu_bTdHNjE
