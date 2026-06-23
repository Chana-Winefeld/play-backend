const { PrismaClient } = require('@prisma/client');
const { joinGame } = require('./game.service');

const prisma = new PrismaClient();

async function main() {
  await prisma.$connect();
  console.log('Connected to database');

  const user = await prisma.user.create({
    data: {
      name: 'Demo User',
      email: `user_${Date.now()}@example.com`,
    },
  });

  const game = await prisma.game.create({
    data: {
      title: 'Demo Game',
      status: 'Waiting',
    },
  });

  try {
    await joinGame(user.id, game.id);
    console.log('Success: User joined game');
  } catch (err) {
    console.error('Error:', err.message);
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());