import fs from "fs";
import decodeAudio from "audio-decode";
import MusicTempo from "music-tempo";

const buffer = fs.readFileSync("music_example.mp3");
const audioData = await decodeAudio(buffer);
const channel = audioData.getChannelData(0); // sol kanal

const mt = new MusicTempo(channel);

console.log("BPM:", mt.tempo);
console.log("Beats:", mt.beats);

// JSON olarak kaydet
fs.writeFileSync("beats.json", JSON.stringify({
  bpm: mt.tempo,
  beats: mt.beats
}, null, 2));

export default mt