import express from "express";
import "dotenv/config";
import router from "./routes/routeUsers.js";


const app = express();
app.use(express.json());


app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use('/', router)


app.listen(3000, () => {
  console.log("server run....");
});
