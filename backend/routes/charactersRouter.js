import { Router } from "express";
import { getCharacters } from "../controllers/charactersController.js";

const charactersRouter = Router();

charactersRouter.get("/", getCharacters);

export default charactersRouter;
