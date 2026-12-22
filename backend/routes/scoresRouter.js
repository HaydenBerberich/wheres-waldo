import { Router } from "express";
import { postScore, getScoreboard } from "../controllers/scoresController.js";

const scoresRouter = Router();

scoresRouter.post("/:gameId", postScore);
scoresRouter.get("/", getScoreboard);

export default scoresRouter;
