import fs from "fs";
import decodeAudio from "audio-decode";
import MusicTempo from "music-tempo";
export async function beatAnalyzer(req,res) {
try {
  const buffer =req.file.buffer;
// const buffer = fs.readFileSync("music_example.mp3");
const audioData = await decodeAudio(buffer);
const channel = audioData.getChannelData(0); 

const mt = new MusicTempo(channel);

console.log("BPM:", mt.tempo);
console.log("Beats:", mt.beats);

// JSON olarak kaydet
   return res.json({
      bpm: mt.tempo,
      beats: mt.beats
    });
fs.writeFileSync("beats.json", JSON.stringify({
  bpm: mt.tempo,
  beats: mt.beats
}, null, 2));
} catch (error) {
    console.error(err);
    return res.status(500).json({ error: "analysis failed" });
}

  
}

export default beatAnalyzer