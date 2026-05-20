import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando limpeza de perguntas e dimensoes antigas...');

  await prisma.resposta.deleteMany({});
  console.log('Respostas apagadas.');

  await prisma.pergunta.deleteMany({});
  console.log('Perguntas apagadas.');

  await prisma.dimensao.deleteMany({});
  console.log('Dimensoes apagadas.');

  console.log('Limpeza concluida com sucesso.');
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });