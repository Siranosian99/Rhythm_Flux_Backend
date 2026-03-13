import express from "express";
import  audioData  from "./songs/song.js";
import { connectDB } from "./services/mongo_server.js";
import { mailSender } from "./utils/mailer.js";
import routers from "./routes/user_router.js"
const app = express();

app.use(express.json()); 
connectDB();
app.get('/', (request, response) => {
  return 'Hello World!';
});
app.use("/userAuth",routers);

mailSender()
app.listen(3000,()=>{
  console.log("Server Running")
}
);