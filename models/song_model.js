import mongoose from "mongoose";

const songSchema = new mongoose.Schema(
  {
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
    timestamps: true, // 🔥 bunu ekle
  },
);

export default mongoose.model("songs", songSchema);
