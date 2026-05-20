import { prisma } from '../config/database';

export class MatrixService {
  static async gerarMatrizCampanha(campanhaId: string) {
    const dimensoes = await prisma.dimensao.findMany({
      include: {
        perguntas: {
          where: { ativo: true },
          include: {
            respostas: {
              where: { campanhaId }
            }
          }
        }
      },
      orderBy: { ordem: 'asc' }
    });

    return dimensoes.map((dimensao) => {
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

      const classificacao = classificar(media, totalRespostas);

      const probabilidade = definirProbabilidade(media, totalRespostas);

      const severidade = definirSeveridade(
        dimensao.nome,
        classificacao
      );

      const nivelRisco = probabilidade * severidade;

      return {
        fatorRisco: dimensao.nome,
        codigo: dimensao.codigo,
        totalRespostas,
        media: Number(media.toFixed(2)),
        probabilidade,
        severidade,
        nivelRisco,
        classificacao,

        prioridade: definirPrioridade(classificacao),

        prazoRecomendado: definirPrazo(classificacao),

        responsavelSugerido: definirResponsavel(
          dimensao.nome
        ),

        tipoMedida: definirTipoMedida(
          classificacao
        ),

        fonteGeradora: gerarFonteGeradora(
          dimensao.nome
        ),

        grupoExposto:
          'Colaboradores participantes da campanha',

        medidasPreventivas: gerarMedidas(
          dimensao.nome,
          classificacao
        ),

        planoAcao: gerarPlanoAcao(
          dimensao.nome,
          classificacao
        ),

        possiveisConsequencias:
          gerarConsequencias(
            dimensao.nome,
            classificacao
          ),

        evidenciasRequeridas:
          gerarEvidencias(classificacao),

        criterioAvaliacao:
          gerarCriterio(
            classificacao,
            media
          )
      };
    });
  }
}

function inverterEscala(valor: number) {
  return 6 - valor;
}

function classificar(media: number, total: number) {
  if (total === 0) return 'SEM_DADOS';

  if (media <= 1.5) return 'BAIXO';

  if (media <= 2.5) return 'MODERADO';

  if (media <= 3.5) return 'ALTO';

  return 'CRITICO';
}

function definirProbabilidade(
  media: number,
  total: number
) {
  if (total === 0) return 0;

  if (media <= 1.5) return 1;

  if (media <= 2.5) return 2;

  if (media <= 3.5) return 3;

  return 4;
}

function definirSeveridade(
  fator: string,
  classificacao: string
) {
  const nome = fator.toLowerCase();

  if (classificacao === 'SEM_DADOS') {
    return 0;
  }

  if (
    nome.includes('assedio') ||
    nome.includes('violencia') ||
    nome.includes('seguranca psicologica') ||
    nome.includes('desgaste')
  ) {
    if (classificacao === 'CRITICO') return 4;

    if (classificacao === 'ALTO') return 4;

    if (classificacao === 'MODERADO') return 3;

    return 2;
  }

  if (classificacao === 'CRITICO') return 4;

  if (classificacao === 'ALTO') return 3;

  if (classificacao === 'MODERADO') return 2;

  return 1;
}

function definirPrioridade(classificacao: string) {
  if (classificacao === 'CRITICO') {
    return 'Imediata';
  }

  if (classificacao === 'ALTO') {
    return 'Alta';
  }

  if (classificacao === 'MODERADO') {
    return 'Media';
  }

  if (classificacao === 'BAIXO') {
    return 'Baixa';
  }

  return 'Aguardando dados';
}

function definirPrazo(classificacao: string) {
  if (classificacao === 'CRITICO') {
    return 'Ate 30 dias';
  }

  if (classificacao === 'ALTO') {
    return 'Ate 60 dias';
  }

  if (classificacao === 'MODERADO') {
    return 'Ate 90 dias';
  }

  if (classificacao === 'BAIXO') {
    return 'Monitoramento continuo';
  }

  return 'Coletar novas respostas';
}

function definirResponsavel(fator: string) {
  const nome = fator.toLowerCase();

  if (nome.includes('lideranca')) {
    return 'Gestao imediata e RH';
  }

  if (nome.includes('assedio')) {
    return 'Direcao, RH e SST';
  }

  if (nome.includes('jornada')) {
    return 'Gestao operacional e RH';
  }

  if (nome.includes('comunicacao')) {
    return 'Gestao e liderancas';
  }

  if (nome.includes('reconhecimento')) {
    return 'Direcao e RH';
  }

  return 'Gestao da empresa, RH e SST';
}

function definirTipoMedida(classificacao: string) {
  if (classificacao === 'CRITICO') {
    return 'Corretiva imediata';
  }

  if (classificacao === 'ALTO') {
    return 'Corretiva e preventiva';
  }

  if (classificacao === 'MODERADO') {
    return 'Preventiva';
  }

  if (classificacao === 'BAIXO') {
    return 'Manutencao e monitoramento';
  }

  return 'Aguardando avaliacao';
}

function gerarFonteGeradora(fator: string) {
  const nome = fator.toLowerCase();

  if (nome.includes('lideranca')) {
    return 'Gestao e suporte da lideranca';
  }

  if (nome.includes('jornada')) {
    return 'Ritmo, jornada e organizacao do tempo de trabalho';
  }

  if (nome.includes('comunicacao')) {
    return 'Processos de comunicacao interna';
  }

  if (nome.includes('assedio')) {
    return 'Relacoes interpessoais e condutas inadequadas';
  }

  if (nome.includes('reconhecimento')) {
    return 'Politicas de reconhecimento e valorizacao';
  }

  if (nome.includes('autonomia')) {
    return 'Controle sobre o trabalho e participacao nas decisoes';
  }

  return 'Organizacao do trabalho';
}

function gerarMedidas(
  fator: string,
  classificacao: string
) {
  if (classificacao === 'SEM_DADOS') {
    return [
      'Coletar dados adicionais para avaliacao do fator psicossocial'
    ];
  }

  if (classificacao === 'CRITICO') {
    return [
      'Realizar avaliacao detalhada do fator de risco identificado',
      'Definir plano de acao corretivo com responsaveis e prazos',
      'Revisar praticas organizacionais associadas ao fator',
      'Registrar evidencias das medidas implantadas',
      'Reavaliar o fator apos implantacao das medidas'
    ];
  }

  if (classificacao === 'ALTO') {
    return [
      'Investigar causas organizacionais associadas ao fator',
      'Implantar medidas preventivas por setor',
      'Orientar liderancas sobre o fator psicossocial identificado',
      'Monitorar indicadores relacionados'
    ];
  }

  if (classificacao === 'MODERADO') {
    return [
      'Monitorar o fator de risco identificado',
      'Aplicar acoes preventivas pontuais',
      'Reavaliar periodicamente a percepcao dos colaboradores'
    ];
  }

  return [
    'Manter controles existentes',
    'Acompanhar em avaliacoes futuras'
  ];
}

function gerarPlanoAcao(
  fator: string,
  classificacao: string
) {
  if (classificacao === 'CRITICO') {
    return `Executar acao imediata sobre o fator "${fator}", com definicao de responsaveis, prazo, evidencias e reavaliacao.`;
  }

  if (classificacao === 'ALTO') {
    return `Implantar acao prioritaria para reducao do risco relacionado a "${fator}", com acompanhamento setorial.`;
  }

  if (classificacao === 'MODERADO') {
    return `Manter monitoramento preventivo do fator "${fator}" e aplicar melhorias pontuais.`;
  }

  if (classificacao === 'BAIXO') {
    return `Manter controles existentes e acompanhar o fator "${fator}" em novas avaliacoes.`;
  }

  return 'Coletar dados adicionais antes de definir plano de acao.';
}

function gerarConsequencias(
  fator: string,
  classificacao: string
) {
  if (classificacao === 'BAIXO') {
    return [
      'Impacto reduzido no ambiente organizacional'
    ];
  }

  if (classificacao === 'MODERADO') {
    return [
      'Reducao do bem-estar organizacional',
      'Queda moderada de produtividade',
      'Aumento de desgaste emocional'
    ];
  }

  if (classificacao === 'ALTO') {
    return [
      'Afastamentos ocupacionais',
      'Absenteismo',
      'Queda significativa de produtividade',
      'Conflitos internos',
      'Aumento de rotatividade'
    ];
  }

  return [
    'Adoecimento mental relacionado ao trabalho',
    'Burnout',
    'Acoes trabalhistas',
    'Elevado absenteismo',
    'Risco reputacional',
    'Comprometimento organizacional grave'
  ];
}

function gerarEvidencias(classificacao: string) {
  if (classificacao === 'CRITICO') {
    return [
      'Plano de acao formal',
      'Ata de reunioes',
      'Treinamentos realizados',
      'Registros de acompanhamento',
      'Indicadores de monitoramento'
    ];
  }

  if (classificacao === 'ALTO') {
    return [
      'Plano preventivo',
      'Treinamentos',
      'Relatorios internos',
      'Evidencias de monitoramento'
    ];
  }

  if (classificacao === 'MODERADO') {
    return [
      'Registros preventivos',
      'Monitoramento periodico'
    ];
  }

  return [
    'Acompanhamento em futuras avaliacoes'
  ];
}

function gerarCriterio(
  classificacao: string,
  media: number
) {
  return `Classificacao ${classificacao} obtida a partir da media ponderada ${media.toFixed(
    2
  )} na avaliacao psicossocial.`;
}