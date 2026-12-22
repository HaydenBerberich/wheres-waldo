import { prisma } from "../lib/prisma.js";

export async function postScore(req, res) {
  const { name } = req.body;
  const { gameId } = req.params;

  const game = await prisma.game.findUnique({
    where: {
      id: Number(gameId),
    },
  });

  const timeMs = game.completedAt.getTime() - game.startedAt.getTime();

  const score = await prisma.score.create({
    data: {
      gameId: Number(gameId),
      name,
      timeMs,
    },
  });

  res.status(200).json(score);
}

export async function getScoreboard(req, res) {
  const scoreboard = await prisma.score.findMany({
    orderBy: {
      timeMs: "asc",
    },
    take: 5,
  });

  res.status(200).json(scoreboard);
}
