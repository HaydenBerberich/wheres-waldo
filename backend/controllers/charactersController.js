import { prisma } from "../lib/prisma.js";

export async function getCharacters(req, res) {
  const characters = await prisma.character.findMany();

  res.status(200).json(characters);
}
