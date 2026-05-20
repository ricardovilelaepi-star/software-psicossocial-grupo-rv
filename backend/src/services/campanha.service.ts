import { prisma } from '../config/database';

export class CampanhaService {
  static async create(data: {
    titulo: string;
    descricao?: string;
    status: 'RASCUNHO' | 'ATIVA' | 'PAUSADA' | 'ENCERRADA';
    empresaId: string;
  }) {
    return prisma.campanha.create({
      data
    });
  }

  static async list() {
    return prisma.campanha.findMany({
      include: {
        empresa: true
      }
    });
  }
}