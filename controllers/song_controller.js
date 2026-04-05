import fs from "fs";
import decodeAudio from "audio-decode";
import MusicTempo from "music-tempo";
import songs from "../models/song_model.js";
import user from "../models/user_model.js";
import { use } from "react";
export async function beatAnalyzer(req, res) {
  try {
    const buffer = req.file.buffer;
    // const buffer = fs.readFileSync("music_example.mp3");
    const audioData = await decodeAudio(buffer);
    const channel = audioData.getChannelData(0);

    const mt = new MusicTempo(channel);

    console.log("BPM:", mt.tempo);
    console.log("Beats:", mt.beats);

    // JSON olarak kaydet
    return res.status(201).json({
      bpm: mt.tempo,
      beats: mt.beats,
    });
    // fs.writeFileSync(
    //   "beats.json",
    //   JSON.stringify(
    //     {
    //       bpm: mt.tempo,
    //       beats: mt.beats,
    //     },
    //     null,
    //     2,
    //   ),
    // );
  } catch (error) {
    console.log(err);
    return res.status(500).json({ error: "analysis failed" });
  }
}

export async function saveRhythms(req, res) {
  try {
    const user_id = req.user._id;
    const bpm = req.body.bpm;
    const name = req.body.name;
    const beats = req.body.beats;
    if (!name || !bpm || !beats || beats.length === 0) {
      return res.status(400).json({
        message: "Fill the blanks",
      });
    }
    const newMusic = await songs.create({
      user_id: "69c44418c8a9c64e16c89708",
      bpm: bpm,
      beats: beats,
      name: name,
    });

    res.status(201).json({
      newMusic,
      user_id,
    });
  } catch (error) {
    return res.status(500).json({
      message: `Error Can't Save Analyze:${error}`,
    });
  }
}
export async function getRhythms(req, res) {
  try {
    user_id = req.user._id;
    const rhythms = await songs.find({
      user_id: user_id,
    });
    if (!rhythms) {
      res.status(404).json({
        errorMessage: "There is No Rhythms",
      });
    }
    res.status(200).json({
      allRhythms: rhythms,
    });
  } catch (error) {
    res.status(500).json({
      errorMessage: "Error fetching Rhythms...",
    });
  }
}
