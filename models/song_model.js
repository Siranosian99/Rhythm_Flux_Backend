import mongoose from "mongoose";

const gateSchema = new mongoose.Schema({
  time: {
    type: Number,  
    required: true
  },
  type: {
    type: String,   
    default: "normal"
  }
});

const songSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  duration: {
    type: Number,   
    required: true
  },
  bpm: {
    type: Number,
    required: true
  },
  beatmap: [gateSchema],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Song", songSchema);