import { Router } from "express";
import { newGame, postGuess } from "../controllers/gamesController.js";

const gamesRouter = Router();

gamesRouter.post("/", newGame);
gamesRouter.post("/:gameId/guess", postGuess);

export default gamesRouter;
