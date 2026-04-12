import mongoose from "mongoose";
import { type } from "os";
import users from "../models/user_model.js";

const scoreSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },

    scores: {
      type: [Number],
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("score", scoreSchema);
