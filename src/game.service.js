const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function joinGame(userId, gameId) {
  const game = await prisma.game.findUnique({ where: { id: gameId } });

  if (!game) {
    throw new Error(`Game ${gameId} not found`);
  }
  if (game.status === 'Live') {
    throw new Error('Cannot join a game that has already started (Live)');
  }
  if (game.status !== 'Waiting') {
    throw new Error(`Game is not open for joining (status: ${game.status})`);
  }

  const existing = await prisma.gameParticipant.findUnique({
    where: { userId_gameId: { userId, gameId } }
  });

  if (existing) {
    throw new Error('User is already registered to this game');
  }

  const participant = await prisma.gameParticipant.create({
    data: { userId, gameId, role: 'Player' }
  });

  return participant;
}

module.exports = { joinGame };