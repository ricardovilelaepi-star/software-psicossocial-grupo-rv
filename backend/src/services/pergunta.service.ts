import { prisma } from '../config/database';

export class PerguntaService {
  static async create(data: {
    codigo: string;
    texto: string;
    tipoResposta?: 'LIKERT_5' | 'TEXTO';
    ordem: number;
    dimensaoId: string;
  }) {
    return prisma.pergunta.create({
      data
    });
  }

  static async list() {
    return prisma.pergunta.findMany({
      include: {
        dimensao: true
      },
      orderBy: {
        ordem: 'asc'
      }
    });
  }
}