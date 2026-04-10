import mongoose from "mongoose";
import { type } from "os";
import users from "../models/user_model.js";

const songSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },
    name: {
      type: String,
      required: true,
    },
    bpm: {
      type: Number,
      required: true,
    },
    beats: {
      type: [Number],
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("songs", songSchema);
