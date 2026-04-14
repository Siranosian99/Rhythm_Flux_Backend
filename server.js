import express from "express";
import { connectDB } from "./services/mongo_server.js";
import dns from "dns/promises";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
// import { mailSender } from "./utils/mailer.js";
import router from "./routes/user_router.js";
import srouter from "./routes/song_router.js";
const app = express();
app.use(express.json());

connectDB();

app.use("/userAuth", router);
app.use("/serviceAnalyze", srouter);

// mailSender()
app.listen(3000, "0.0.0.0", () => {
  console.log("Server Running");
});
