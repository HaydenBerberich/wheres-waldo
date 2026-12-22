import express from "express";
import gamesRouter from "./routes/gamesRouter.js";
import scoresRouter from "./routes/scoresRouter.js";
import charactersRouter from "./routes/charactersRouter.js";
import cors from "cors";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/games", gamesRouter);
app.use("/scores", scoresRouter);
app.use("/characters", charactersRouter);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
