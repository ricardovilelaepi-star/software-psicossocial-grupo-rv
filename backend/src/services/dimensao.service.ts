import { prisma } from '../config/database';

export class DimensaoService {
  static async create(data: {
    codigo: string;
    nome: string;
    ordem: number;
  }) {
    return prisma.dimensao.create({
      data
    });
  }

  static async list() {
    return prisma.dimensao.findMany({
      include: {
        perguntas: true
      },
      orderBy: {
        ordem: 'asc'
      }
    });
  }
}