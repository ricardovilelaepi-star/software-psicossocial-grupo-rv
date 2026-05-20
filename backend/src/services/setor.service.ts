import { prisma } from '../config/database';

export class SetorService {
  static async create(data: {
    nome: string;
    descricao?: string;
    empresaId: string;
  }) {
    return prisma.setor.create({
      data
    });
  }

  static async list() {
    return prisma.setor.findMany({
      include: {
        empresa: true
      }
    });
  }
}