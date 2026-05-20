import { prisma } from '../config/database';

export class RespostaService {

  static async create(data: {
    valor?: number;
    texto?: string;

    perguntaId: string;
    campanhaId: string;
    setorId: string;
  }) {

    return prisma.resposta.create({
      data
    });

  }

  static async list() {

    return prisma.resposta.findMany({
      include: {
        pergunta: true,
        campanha: true,
        setor: true
      }
    });

  }

}