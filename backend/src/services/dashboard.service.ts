import { prisma } from '../config/database';

export class DashboardService {
  static async resumoCampanha(campanhaId: string) {
    const dimensoes = await prisma.dimensao.findMany({
      include: {
        perguntas: {
          where: {
            ativo: true
          },
          include: {
            respostas: {
              where: {
                campanhaId
              }
            }
          }
        }
      },
      orderBy: {
        ordem: 'asc'
      }
    });

    const resumo = dimensoes.map((dimensao) => {
      let somaPonderada = 0;
      let pesoTotal = 0;
      let totalRespostas = 0;

      for (const pergunta of dimensao.perguntas) {
        for (const resposta of pergunta.respostas) {
          if (!resposta.valor) continue;

          const valorAjustado = pergunta.escalaInvertida
            ? inverterEscala(resposta.valor)
            : resposta.valor;

          const peso = pergunta.peso || 1;

          somaPonderada += valorAjustado * peso;
          pesoTotal += peso;
          totalRespostas++;
        }
      }

      const media = pesoTotal > 0 ? somaPonderada / pesoTotal : 0;

      let classificacao = 'SEM_DADOS';

      if (totalRespostas > 0) {
        if (media <= 1.5) classificacao = 'BAIXO';
        else if (media <= 2.5) classificacao = 'MODERADO';
        else if (media <= 3.5) classificacao = 'ALTO';
        else classificacao = 'CRITICO';
      }

      return {
        dimensao: dimensao.nome,
        codigo: dimensao.codigo,
        totalRespostas,
        media: Number(media.toFixed(2)),
        classificacao
      };
    });

    return resumo;
  }
}

function inverterEscala(valor: number) {
  if (valor === 1) return 5;
  if (valor === 2) return 4;
  if (valor === 3) return 3;
  if (valor === 4) return 2;
  if (valor === 5) return 1;

  return valor;
}