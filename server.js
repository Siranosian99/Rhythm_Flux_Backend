import express from "express";
import  audioData  from "./songs/song.js";
import { connectDB } from "./services/mongo_server.js";
const app = express();

app.use(express.json()); 
connectDB();
app.get('/', (request, response) => {
  return 'Hello World!';
});

app.listen(3000,()=>{
  console.log("Server Running")
}
);