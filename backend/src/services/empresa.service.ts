import { prisma } from '../config/database';

export class EmpresaService {

  static async create(data: {
    razaoSocial: string;
    nomeFantasia?: string;
    cnpj: string;
    email?: string;
    telefone?: string;
    consultoriaId: string;
  }) {

    const empresa = await prisma.empresa.create({
      data
    });

    return empresa;
  }

  static async list() {

    return prisma.empresa.findMany({
      include: {
        setores: true,
        campanhas: true
      }
    });

  }

}