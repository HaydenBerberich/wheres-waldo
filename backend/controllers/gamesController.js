import { prisma } from "../lib/prisma.js";

export async function newGame(req, res) {
  const game = await prisma.game.create({
    data: {},
  });

  res.status(200).json(game);
}

export async function postGuess(req, res) {
  const { gameId } = req.params;
  let { x, y, characterId } = req.body;
  x = Number(x);
  y = Number(y);
  characterId = Number(characterId);

  const character = await prisma.character.findUnique({
    where: {
      id: characterId,
    },
  });

  if (Math.abs(x - character.x) <= 3 && Math.abs(y - character.y) <= 3) {
    await prisma.foundCharacter.create({
      data: {
        characterId,
        gameId: Number(gameId),
      },
    });

    const game = await prisma.game.findUnique({
      where: {
        id: Number(gameId),
      },
      include: {
        foundCharacters: true,
      },
    });

    if (game.foundCharacters.length >= 5) {
      await prisma.game.update({
        where: {
          id: Number(gameId),
        },
        data: {
          completedAt: new Date(),
        },
      });

      return res.status(200).json({
        message: "You win!",
      });
    }

    return res.status(200).json({
      message: "Correct!",
    });
  }

  res.status(400).json({
    message: "Incorrect. Try again.",
  });
}
