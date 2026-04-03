import express from "express";
import multer from "multer";
import { beatAnalyzer, saveRhythms } from "../controllers/song_controller.js";
import { upload } from "../middlewares/upload.middleware.js";
const srouter = express.Router();

srouter.post("/analyzeMusic", upload.single("audio"), beatAnalyzer);
srouter.post("/saveRhythms", saveRhythms);

export default srouter;
