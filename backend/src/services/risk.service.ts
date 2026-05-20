import { prisma } from '../config/database';

export class RiskService {

  static async calcularRiscoPorDimensao(
    campanhaId: string,
    dimensaoId: string
  ) {

    const respostas = await prisma.resposta.findMany({
      where: {
        campanhaId,
        pergunta: {
          dimensaoId
        }
      },
      include: {
        pergunta: true
      }
    });

    if (respostas.length === 0) {
      return {
        media: 0,
        classificacao: 'SEM_DADOS'
      };
    }

    const soma = respostas.reduce((acc, item) => {
      return acc + (item.valor || 0);
    }, 0);

    const media = soma / respostas.length;

    let classificacao = '';

    if (media <= 1.5) {
      classificacao = 'BAIXO';
    } else if (media <= 2.5) {
      classificacao = 'MODERADO';
    } else if (media <= 3.5) {
      classificacao = 'ALTO';
    } else {
      classificacao = 'CRITICO';
    }

    return {
      totalRespostas: respostas.length,
      media,
      classificacao
    };

  }

}