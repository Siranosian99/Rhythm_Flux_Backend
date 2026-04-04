import fs from "fs";
import decodeAudio from "audio-decode";
import MusicTempo from "music-tempo";
import songs from "../models/song_model.js";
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
    const bpm = req.body.bpm;
    const name = req.body.name;
    const beats = req.body.beats;
    if (!name || !bpm || !beats || beats.length === 0) {
      return res.status(400).json({
        message: "Fill the blanks",
      });
    }
    const newMusic = await songs.create({
      bpm: bpm,
      beats: beats,
      name: name,
    });

    res.status(201).json({
      newMusic,
    });
  } catch (error) {
    return res.status(500).json({
      message: `Error Can't Save Analyze:${error}`,
    });
  }
}
