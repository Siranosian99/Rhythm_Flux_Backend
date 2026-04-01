import express from "express";
import multer  from "multer";
import { beatAnalyzer } from "../songs/song";
import { upload } from "../middlewares/upload.middleware";
const srouter = express.Router();

srouter.post("/analyze", upload.single("audio"), beatAnalyzer)
// router.post("/login", loginUser);
// router.get("/verify", verifyEmail);
// router.get("/me",authMiddleware, getUser);
// router.post("/refresh", refreshToken);

export default srouter;