import mongoose from "mongoose";
import { type } from "os";

const songSchema = new mongoose.Schema(
  {
    user_id: {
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
