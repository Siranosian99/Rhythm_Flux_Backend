import express from "express";
import multer from "multer";
import { authMiddleware } from "../middlewares/token_middleware.js";

import {
  beatAnalyzer,
  getRhythms,
  saveRhythms,
} from "../controllers/song_controller.js";
import { upload } from "../middlewares/upload.middleware.js";
const srouter = express.Router();

srouter.post("/analyzeMusic", upload.single("audio"), beatAnalyzer);
srouter.post("/saveRhythms", authMiddleware, saveRhythms);
srouter.get("/getRhythms", authMiddleware, getRhythms);

export default srouter;
