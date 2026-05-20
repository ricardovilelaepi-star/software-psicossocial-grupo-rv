import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const dimensoes = [

  {
    codigo: 'DIM_001',
    nome: 'Exigencias do Trabalho',
    ordem: 1,
    perguntas: [
      {
        codigo: 'DIM_001_P01',
        texto: 'As atividades possuem prazo adequado para execucao?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'exigencias'
      },
      {
        codigo: 'DIM_001_P02',
        texto: 'O volume de atividades interfere na qualidade da execucao do trabalho?',
        tipoPergunta: 'NEUTRA',
        escalaInvertida: false,
        peso: 1.2,
        categoria: 'exigencias'
      },
      {
        codigo: 'DIM_001_P03',
        texto: 'Existem periodos frequentes de pressao excessiva no trabalho?',
        tipoPergunta: 'NEGATIVA',
        escalaInvertida: false,
        peso: 1.5,
        categoria: 'exigencias'
      },
      {
        codigo: 'DIM_001_P04',
        texto: 'As demandas de trabalho permitem pausas adequadas durante a jornada?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'exigencias'
      }
    ]
  },

  {
    codigo: 'DIM_002',
    nome: 'Organizacao do Trabalho',
    ordem: 2,
    perguntas: [
      {
        codigo: 'DIM_002_P01',
        texto: 'As responsabilidades do seu trabalho estao claramente definidas?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'organizacao'
      },
      {
        codigo: 'DIM_002_P02',
        texto: 'A distribuicao das atividades favorece a realizacao adequada do trabalho?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'organizacao'
      },
      {
        codigo: 'DIM_002_P03',
        texto: 'Mudancas de prioridade ocorrem sem orientacao suficiente?',
        tipoPergunta: 'NEGATIVA',
        escalaInvertida: false,
        peso: 1.3,
        categoria: 'organizacao'
      },
      {
        codigo: 'DIM_002_P04',
        texto: 'As informacoes necessarias para executar as tarefas chegam em tempo adequado?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'organizacao'
      }
    ]
  },

  {
    codigo: 'DIM_003',
    nome: 'Controle e Autonomia',
    ordem: 3,
    perguntas: [
      {
        codigo: 'DIM_003_P01',
        texto: 'Voce possui autonomia adequada para organizar a execucao das suas atividades?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'autonomia'
      },
      {
        codigo: 'DIM_003_P02',
        texto: 'Voce consegue participar de decisoes que afetam diretamente sua rotina de trabalho?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'autonomia'
      },
      {
        codigo: 'DIM_003_P03',
        texto: 'Ha pouca margem para ajustar a forma de executar suas tarefas quando necessario?',
        tipoPergunta: 'NEGATIVA',
        escalaInvertida: false,
        peso: 1.2,
        categoria: 'autonomia'
      },
      {
        codigo: 'DIM_003_P04',
        texto: 'As regras e procedimentos permitem realizar o trabalho com clareza e seguranca?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'autonomia'
      }
    ]
  },

  {
    codigo: 'DIM_004',
    nome: 'Ritmo e Jornada',
    ordem: 4,
    perguntas: [
      {
        codigo: 'DIM_004_P01',
        texto: 'O ritmo de trabalho permite executar as atividades com qualidade?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'jornada'
      },
      {
        codigo: 'DIM_004_P02',
        texto: 'As pausas durante a jornada sao suficientes para recuperacao adequada?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'jornada'
      },
      {
        codigo: 'DIM_004_P03',
        texto: 'Existem periodos frequentes de aceleracao excessiva do ritmo de trabalho?',
        tipoPergunta: 'NEGATIVA',
        escalaInvertida: false,
        peso: 1.4,
        categoria: 'jornada'
      },
      {
        codigo: 'DIM_004_P04',
        texto: 'A jornada de trabalho permite equilibrio adequado entre produtividade e recuperacao?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'jornada'
      }
    ]
  },

  {
    codigo: 'DIM_005',
    nome: 'Comunicacao Organizacional',
    ordem: 5,
    perguntas: [
      {
        codigo: 'DIM_005_P01',
        texto: 'As informacoes relacionadas ao trabalho sao comunicadas com clareza?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'comunicacao'
      },
      {
        codigo: 'DIM_005_P02',
        texto: 'Voce recebe orientacoes suficientes para executar suas atividades?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'comunicacao'
      },
      {
        codigo: 'DIM_005_P03',
        texto: 'Existem falhas frequentes de comunicacao que dificultam o trabalho?',
        tipoPergunta: 'NEGATIVA',
        escalaInvertida: false,
        peso: 1.3,
        categoria: 'comunicacao'
      },
      {
        codigo: 'DIM_005_P04',
        texto: 'As mudancas internas sao comunicadas em tempo adequado?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'comunicacao'
      }
    ]
  },

  {
    codigo: 'DIM_006',
    nome: 'Lideranca e Suporte',
    ordem: 6,
    perguntas: [
      {
        codigo: 'DIM_006_P01',
        texto: 'A lideranca oferece apoio adequado para realizacao das atividades?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'lideranca'
      },
      {
        codigo: 'DIM_006_P02',
        texto: 'Voce recebe retorno construtivo sobre seu trabalho quando necessario?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'lideranca'
      },
      {
        codigo: 'DIM_006_P03',
        texto: 'Existem situacoes frequentes de falta de suporte da lideranca?',
        tipoPergunta: 'NEGATIVA',
        escalaInvertida: false,
        peso: 1.4,
        categoria: 'lideranca'
      },
      {
        codigo: 'DIM_006_P04',
        texto: 'A lideranca demonstra disponibilidade para auxiliar na resolucao de dificuldades relacionadas ao trabalho?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'lideranca'
      }
    ]
  },

  {
    codigo: 'DIM_007',
    nome: 'Relacionamentos Interpessoais',
    ordem: 7,
    perguntas: [
      {
        codigo: 'DIM_007_P01',
        texto: 'Existe cooperacao adequada entre as pessoas da equipe?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'relacionamentos'
      },
      {
        codigo: 'DIM_007_P02',
        texto: 'O ambiente de trabalho favorece relacoes profissionais respeitosas?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'relacionamentos'
      },
      {
        codigo: 'DIM_007_P03',
        texto: 'Existem conflitos frequentes que dificultam a realizacao do trabalho?',
        tipoPergunta: 'NEGATIVA',
        escalaInvertida: false,
        peso: 1.4,
        categoria: 'relacionamentos'
      },
      {
        codigo: 'DIM_007_P04',
        texto: 'As equipes conseguem manter comunicacao profissional durante as atividades?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'relacionamentos'
      }
    ]
  },

  {
    codigo: 'DIM_008',
    nome: 'Reconhecimento Profissional',
    ordem: 8,
    perguntas: [
      {
        codigo: 'DIM_008_P01',
        texto: 'O trabalho realizado e reconhecido de forma adequada pela organizacao?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'reconhecimento'
      },
      {
        codigo: 'DIM_008_P02',
        texto: 'Existe percepcao de valorizacao profissional no ambiente de trabalho?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'reconhecimento'
      },
      {
        codigo: 'DIM_008_P03',
        texto: 'A falta de reconhecimento interfere na motivacao para realizar o trabalho?',
        tipoPergunta: 'NEGATIVA',
        escalaInvertida: false,
        peso: 1.3,
        categoria: 'reconhecimento'
      },
      {
        codigo: 'DIM_008_P04',
        texto: 'As oportunidades de desenvolvimento sao percebidas como justas e acessiveis?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'reconhecimento'
      }
    ]
  },

  {
    codigo: 'DIM_009',
    nome: 'Seguranca Psicologica',
    ordem: 9,
    perguntas: [
      {
        codigo: 'DIM_009_P01',
        texto: 'As pessoas conseguem expressar opinioes profissionais sem receio excessivo?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'seguranca_psicologica'
      },
      {
        codigo: 'DIM_009_P02',
        texto: 'O ambiente permite esclarecer duvidas relacionadas ao trabalho com seguranca?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'seguranca_psicologica'
      },
      {
        codigo: 'DIM_009_P03',
        texto: 'Existem receios frequentes de represalias ao relatar problemas relacionados ao trabalho?',
        tipoPergunta: 'NEGATIVA',
        escalaInvertida: false,
        peso: 1.5,
        categoria: 'seguranca_psicologica'
      },
      {
        codigo: 'DIM_009_P04',
        texto: 'As liderancas demonstram abertura para ouvir sugestoes e preocupacoes?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'seguranca_psicologica'
      }
    ]
  },

  {
    codigo: 'DIM_010',
    nome: 'Assedio e Violencia',
    ordem: 10,
    perguntas: [
      {
        codigo: 'DIM_010_P01',
        texto: 'O ambiente de trabalho demonstra respeito nas relacoes profissionais?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'assedio'
      },
      {
        codigo: 'DIM_010_P02',
        texto: 'As condutas profissionais seguem padroes adequados de respeito e convivencia?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'assedio'
      },
      {
        codigo: 'DIM_010_P03',
        texto: 'Existem situacoes frequentes de desrespeito, constrangimento ou tratamento inadequado?',
        tipoPergunta: 'NEGATIVA',
        escalaInvertida: false,
        peso: 1.8,
        categoria: 'assedio'
      },
      {
        codigo: 'DIM_010_P04',
        texto: 'A empresa demonstra preocupacao em prevenir conflitos inadequados no ambiente de trabalho?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'assedio'
      }
    ]
  },

  {
    codigo: 'DIM_011',
    nome: 'Equilibrio Trabalho Vida',
    ordem: 11,
    perguntas: [
      {
        codigo: 'DIM_011_P01',
        texto: 'A jornada de trabalho permite conciliacao adequada com a vida pessoal?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'equilibrio'
      },
      {
        codigo: 'DIM_011_P02',
        texto: 'As demandas profissionais permitem tempo adequado de descanso e recuperacao?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'equilibrio'
      },
      {
        codigo: 'DIM_011_P03',
        texto: 'As exigencias do trabalho interferem frequentemente na vida pessoal?',
        tipoPergunta: 'NEGATIVA',
        escalaInvertida: false,
        peso: 1.5,
        categoria: 'equilibrio'
      },
      {
        codigo: 'DIM_011_P04',
        texto: 'A organizacao do trabalho favorece manutencao adequada da qualidade de vida?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'equilibrio'
      }
    ]
  },

  {
    codigo: 'DIM_012',
    nome: 'Desgaste Mental Relacionado ao Trabalho',
    ordem: 12,
    perguntas: [
      {
        codigo: 'DIM_012_P01',
        texto: 'As atividades de trabalho permitem manter estabilidade emocional adequada durante a rotina?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'desgaste'
      },
      {
        codigo: 'DIM_012_P02',
        texto: 'O ambiente de trabalho favorece bem-estar durante a execucao das atividades?',
        tipoPergunta: 'POSITIVA',
        escalaInvertida: true,
        peso: 1,
        categoria: 'desgaste'
      },
      {
        codigo: 'DIM_012_P03',
        texto: 'As atividades de trabalho geram desgaste mental frequente?',
        tipoPergunta: 'NEGATIVA',
        escalaInvertida: false,
        peso: 1.7,
        categoria: 'desgaste'
      },
      {
        codigo: 'DIM_012_P04',
        texto: 'Ao final da jornada, existe sensacao frequente de esgotamento relacionado ao trabalho?',
        tipoPergunta: 'NEGATIVA',
        escalaInvertida: false,
        peso: 1.7,
        categoria: 'desgaste'
      }
    ]
  }

];
async function main() {
  for (const dimensao of dimensoes) {
    const dim = await prisma.dimensao.upsert({
      where: { codigo: dimensao.codigo },
      update: {
        nome: dimensao.nome,
        ordem: dimensao.ordem
      },
      create: {
        codigo: dimensao.codigo,
        nome: dimensao.nome,
        ordem: dimensao.ordem
      }
    });

    for (const pergunta of dimensao.perguntas) {
      await prisma.pergunta.upsert({
        where: {
          codigo: pergunta.codigo
        },
        update: {
          texto: pergunta.texto,
          ordem: Number(pergunta.codigo.split('_P')[1]),
          tipoPergunta: pergunta.tipoPergunta as any,
          escalaInvertida: pergunta.escalaInvertida,
          peso: pergunta.peso,
          categoria: pergunta.categoria,
          dimensaoId: dim.id,
          ativo: true
        },
        create: {
          codigo: pergunta.codigo,
          texto: pergunta.texto,
          ordem: Number(pergunta.codigo.split('_P')[1]),
          tipoPergunta: pergunta.tipoPergunta as any,
          escalaInvertida: pergunta.escalaInvertida,
          peso: pergunta.peso,
          categoria: pergunta.categoria,
          dimensaoId: dim.id,
          ativo: true
        }
      });
    }
  }

  console.log('Seed profissional concluido com sucesso.');
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });