import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

import { prisma } from '../config/database';
import { DashboardService } from './dashboard.service';
import { MatrixService } from './matrix.service';

export class PdfService {
  static async gerarRelatorioCampanha(campanhaId: string) {
    const resumo = await DashboardService.resumoCampanha(campanhaId);
    const matriz = await MatrixService.gerarMatrizCampanha(campanhaId);

    const campanha = await prisma.campanha.findUnique({
      where: { id: campanhaId },
      include: {
        empresa: {
          include: {
            consultoria: true
          }
        }
      }
    });

    if (!campanha) {
      throw new Error('Campanha nao encontrada.');
    }

    const pasta = path.resolve(__dirname, '../../relatorios');

    if (!fs.existsSync(pasta)) {
      fs.mkdirSync(pasta);
    }

    const nomeArquivo = `relatorio-${campanhaId}.pdf`;
    const caminhoArquivo = path.join(pasta, nomeArquivo);

    const doc = new PDFDocument({
      margin: 45,
      size: 'A4'
    });

    doc.pipe(fs.createWriteStream(caminhoArquivo));

    const azul = '#232d37';
    const cinza = '#64748b';
    const verde = '#22c55e';

    function corRisco(classificacao: string) {
      if (classificacao === 'BAIXO') return '#22c55e';
      if (classificacao === 'MODERADO') return '#facc15';
      if (classificacao === 'ALTO') return '#fb923c';
      if (classificacao === 'CRITICO') return '#ef4444';
      return '#94a3b8';
    }

    function titulo(texto: string) {
      doc.moveDown(1);
      doc.fontSize(17).fillColor(azul).text(texto);
      doc.moveDown(0.5);
      doc.moveTo(45, doc.y).lineTo(550, doc.y).strokeColor('#cbd5e1').stroke();
      doc.moveDown(1);
    }

    function rodape() {
      const bottom = 770;

      doc.save();

      doc
        .fontSize(8)
        .fillColor(cinza)
        .text('Grupo Ricardo Vilela | Relatorio Psicossocial NR-1', 45, bottom, {
          lineBreak: false
        });

      doc
        .fontSize(8)
        .fillColor(cinza)
        .text('Documento gerado automaticamente', 390, bottom, {
          width: 150,
          align: 'right',
          lineBreak: false
        });

      doc.restore();
    }

    doc.rect(0, 0, 595, 160).fill(azul);

    doc
      .fillColor('#ffffff')
      .fontSize(24)
      .text('RELATORIO PSICOSSOCIAL', 45, 55, { align: 'center' });

    doc
      .fontSize(13)
      .text('Avaliacao de Riscos Psicossociais Relacionados ao Trabalho', 45, 92, {
        align: 'center'
      });

    doc.fillColor('#111827').fontSize(12);

    doc.text(`Empresa avaliada: ${campanha.empresa.razaoSocial}`, 70, 220);
    doc.text(`CNPJ: ${campanha.empresa.cnpj || 'Nao informado'}`, 70, 245);
    doc.text(`Campanha: ${campanha.titulo}`, 70, 270);
    doc.text(`Data de emissao: ${new Date().toLocaleDateString('pt-BR')}`, 70, 295);
    doc.text(`Consultoria responsavel: ${campanha.empresa.consultoria.razaoSocial}`, 70, 320);

    doc
      .fillColor(cinza)
      .fontSize(10)
      .text(
        'Documento tecnico gerado para apoio ao gerenciamento dos fatores de risco psicossociais relacionados ao trabalho, com base em questionario estruturado, matriz de risco, classificacao ponderada e plano de acao preventivo.',
        70,
        380,
        {
          width: 455,
          align: 'justify'
        }
      );

    doc.addPage();

    titulo('1. Apresentacao tecnica');

    doc
      .fontSize(10.5)
      .fillColor('#111827')
      .text(
        'Este relatorio apresenta os resultados da avaliacao psicossocial realizada por meio de questionario estruturado, utilizando escala Likert, ponderacao tecnica, escala invertida para perguntas positivas e criterios de classificacao de risco.',
        { align: 'justify' }
      );

    doc.moveDown();

    doc.text(
      'A avaliacao contempla fatores relacionados a organizacao do trabalho, exigencias ocupacionais, jornada, autonomia, lideranca, comunicacao, relacionamentos interpessoais, reconhecimento, seguranca psicologica, assedio, equilibrio trabalho-vida e desgaste mental relacionado ao trabalho.',
      { align: 'justify' }
    );

    doc.moveDown();

    doc.text(
      'Este documento deve ser utilizado como ferramenta de apoio a gestao preventiva, nao substituindo a analise tecnica complementar da empresa, da consultoria de SST e dos responsaveis legais.',
      { align: 'justify' }
    );

    rodape();

    doc.addPage();

    titulo('2. Resumo executivo');

    const criticos = resumo.filter((i) => i.classificacao === 'CRITICO').length;
    const altos = resumo.filter((i) => i.classificacao === 'ALTO').length;
    const moderados = resumo.filter((i) => i.classificacao === 'MODERADO').length;
    const baixos = resumo.filter((i) => i.classificacao === 'BAIXO').length;

    const cards = [
      ['Criticos', criticos, '#ef4444'],
      ['Altos', altos, '#fb923c'],
      ['Moderados', moderados, '#facc15'],
      ['Baixos', baixos, verde]
    ];

    let x = 45;

    cards.forEach(([label, valor, cor]: any) => {
      doc.roundedRect(x, 110, 115, 70, 8).fill(cor);

      doc
        .fillColor('#111827')
        .fontSize(22)
        .text(String(valor), x, 125, {
          width: 115,
          align: 'center'
        });

      doc
        .fillColor('#111827')
        .fontSize(10)
        .text(label, x, 155, {
          width: 115,
          align: 'center'
        });

      x += 125;
    });

    doc.y = 215;

    doc.rect(45, doc.y, 505, 24).fill(azul);

    doc.fillColor('#ffffff').fontSize(10);
    doc.text('Dimensao', 55, doc.y - 18);
    doc.text('Media', 300, doc.y - 18);
    doc.text('Classificacao', 365, doc.y - 18);
    doc.text('Respostas', 470, doc.y - 18);

    doc.y += 8;

    resumo.forEach((item) => {
      const y = doc.y;

      doc.rect(45, y, 505, 28).fill('#f8fafc');

      doc.fillColor('#111827').fontSize(9).text(item.dimensao, 55, y + 8, {
        width: 230
      });

      doc.text(String(item.media), 305, y + 8);

      doc.fillColor(corRisco(item.classificacao)).text(item.classificacao, 365, y + 8);

      doc.fillColor('#111827').text(String(item.totalRespostas), 485, y + 8);

      doc.y = y + 32;
    });

    rodape();

    doc.addPage();

    titulo('3. Matriz de risco psicossocial');

    matriz.forEach((item) => {
      if (doc.y > 700) {
        rodape();
        doc.addPage();
      }

      const y = doc.y;

      doc.roundedRect(45, y, 505, 105, 8).strokeColor('#cbd5e1').stroke();

      doc.fillColor(azul).fontSize(12).text(item.fatorRisco, 60, y + 12, {
        width: 300
      });

      doc.fillColor(corRisco(item.classificacao)).fontSize(11).text(item.classificacao, 430, y + 12, {
        width: 90,
        align: 'right'
      });

      doc.fillColor('#334155').fontSize(9);
      doc.text(`Media: ${item.media}`, 60, y + 38);
      doc.text(`Nivel de risco: ${item.nivelRisco}`, 160, y + 38);
      doc.text(`Probabilidade: ${item.probabilidade}`, 280, y + 38);
      doc.text(`Severidade: ${item.severidade}`, 410, y + 38);
      doc.text(`Prioridade: ${item.prioridade}`, 60, y + 58);
      doc.text(`Prazo: ${item.prazoRecomendado}`, 210, y + 58);
      doc.text(`Responsavel: ${item.responsavelSugerido}`, 60, y + 78, {
        width: 440
      });

      doc.y = y + 125;
    });

    rodape();

    doc.addPage();

    titulo('4. Plano de acao recomendado');

    matriz.forEach((item) => {
      if (doc.y > 680) {
        rodape();
        doc.addPage();
      }

      doc.fillColor(azul).fontSize(12).text(item.fatorRisco);
      doc.fillColor(corRisco(item.classificacao)).fontSize(10).text(`Classificacao: ${item.classificacao}`);

      doc
        .fillColor('#334155')
        .fontSize(9.5)
        .text(`Plano de acao: ${item.planoAcao}`, {
          align: 'justify'
        });

      doc.moveDown(0.5);

      doc.fillColor('#111827').fontSize(9.5).text('Medidas preventivas:');

      item.medidasPreventivas.forEach((medida: string) => {
        doc.fillColor('#334155').fontSize(9).text(`• ${medida}`, {
          indent: 10
        });
      });

      doc.moveDown(1);
    });

    rodape();

    doc.addPage();

    titulo('5. Conclusao tecnica');

    doc
      .fontSize(10.5)
      .fillColor('#111827')
      .text(
        'Os resultados apresentados indicam fatores psicossociais que devem ser analisados de forma integrada com a realidade operacional da empresa, considerando setores, funcoes, organizacao do trabalho, historico de afastamentos, absenteismo, rotatividade e demais evidencias internas.',
        { align: 'justify' }
      );

    doc.moveDown();

    doc.text(
      'Recomenda-se que as acoes propostas sejam formalizadas em plano de acao, com responsaveis, prazos, evidencias de execucao e reavaliacao periodica. O acompanhamento continuo fortalece a gestao preventiva, a rastreabilidade tecnica e a demonstracao de diligencia da empresa frente aos riscos psicossociais relacionados ao trabalho.',
      { align: 'justify' }
    );

    doc.moveDown(5);

    doc.strokeColor('#cbd5e1').moveTo(150, doc.y).lineTo(450, doc.y).stroke();

    doc.moveDown(1.5);

    doc
      .fillColor('#111827')
      .fontSize(11)
      .text(campanha.empresa.consultoria.responsavelTecnico || '', {
        align: 'center'
      });

    doc
      .fontSize(10)
      .fillColor('#334155')
      .text(campanha.empresa.consultoria.cargoFuncao || '', {
        align: 'center'
      });

    doc
      .fontSize(9)
      .fillColor(cinza)
      .text(`Registro Profissional: ${campanha.empresa.consultoria.registroProfissional || ''}`, {
        align: 'center'
      });

    doc.moveDown(2);

    doc
      .fontSize(9)
      .fillColor('#111827')
      .text(campanha.empresa.consultoria.razaoSocial, {
        align: 'center'
      });

    doc
      .fillColor('#334155')
      .text(`CNPJ: ${campanha.empresa.consultoria.cnpj}`, {
        align: 'center'
      });

    doc.text(campanha.empresa.consultoria.endereco || '', {
      align: 'center'
    });

    doc.text(campanha.empresa.consultoria.cidadeUf || '', {
      align: 'center'
    });

    doc.text(campanha.empresa.consultoria.telefone || '', {
      align: 'center'
    });

    doc.text(campanha.empresa.consultoria.email || '', {
      align: 'center'
    });

    doc.moveDown(2);

    doc
      .fillColor(cinza)
      .fontSize(8)
      .text('Documento gerado automaticamente pelo sistema psicossocial do Grupo Ricardo Vilela.', {
        align: 'center'
      });

    rodape();

    doc.end();

    return {
      arquivo: nomeArquivo,
      caminho: caminhoArquivo
    };
  }

  static async gerarInventarioPsicossocial(campanhaId: string) {
    const matriz = await MatrixService.gerarMatrizCampanha(campanhaId);

    const campanha = await prisma.campanha.findUnique({
      where: { id: campanhaId },
      include: {
        empresa: {
          include: {
            consultoria: true
          }
        }
      }
    });

    if (!campanha) {
      throw new Error('Campanha nao encontrada.');
    }

    const pasta = path.resolve(__dirname, '../../relatorios');

    if (!fs.existsSync(pasta)) {
      fs.mkdirSync(pasta);
    }

    const nomeArquivo = `inventario-psicossocial-${campanhaId}.pdf`;
    const caminhoArquivo = path.join(pasta, nomeArquivo);

    const doc = new PDFDocument({
      margin: 45,
      size: 'A4'
    });

    doc.pipe(fs.createWriteStream(caminhoArquivo));

    const azul = '#232d37';
    const cinza = '#64748b';

    doc.rect(0, 0, 595, 150).fill(azul);

    doc.fillColor('#ffffff').fontSize(22).text(
      'INVENTARIO DE RISCOS PSICOSSOCIAIS',
      45,
      55,
      { align: 'center' }
    );

    doc.fontSize(12).text(
      'Documento integrante da gestao de riscos ocupacionais',
      45,
      90,
      { align: 'center' }
    );

    doc.fillColor('#111827').fontSize(11);
    doc.text(`Empresa avaliada: ${campanha.empresa.razaoSocial}`, 60, 200);
    doc.text(`CNPJ: ${campanha.empresa.cnpj || 'Nao informado'}`, 60, 225);
    doc.text(`Campanha: ${campanha.titulo}`, 60, 250);
    doc.text(`Data de emissao: ${new Date().toLocaleDateString('pt-BR')}`, 60, 275);
    doc.text(`Consultoria responsavel: ${campanha.empresa.consultoria.razaoSocial}`, 60, 300);

    doc.fillColor(cinza).fontSize(10).text(
      'Este documento apresenta o inventario dos fatores de risco psicossociais identificados na avaliacao, contendo fonte geradora, grupo exposto, probabilidade, severidade, nivel de risco, classificacao e medidas preventivas recomendadas.',
      60,
      350,
      { width: 470, align: 'justify' }
    );

    doc.addPage();

    doc.fillColor(azul).fontSize(17).text('1. Inventario tecnico dos riscos psicossociais');
    doc.moveDown();

    matriz.forEach((item, index) => {
      if (doc.y > 670) {
        doc.addPage();
      }

      doc.fillColor(azul).fontSize(12).text(`${index + 1}. ${item.fatorRisco}`);

      doc.fillColor('#334155').fontSize(9.5);
      doc.text(`Fonte geradora: ${item.fonteGeradora}`);
      doc.text(`Grupo exposto: ${item.grupoExposto}`);
      doc.text(`Probabilidade: ${item.probabilidade}`);
      doc.text(`Severidade: ${item.severidade}`);
      doc.text(`Nivel de risco: ${item.nivelRisco}`);
      doc.text(`Classificacao: ${item.classificacao}`);
      doc.text(`Prioridade: ${item.prioridade}`);
      doc.text(`Prazo recomendado: ${item.prazoRecomendado}`);
      doc.text(`Responsavel sugerido: ${item.responsavelSugerido}`);

      doc.moveDown(0.5);

      doc.fillColor('#111827').fontSize(9.5).text('Medidas preventivas:');

      item.medidasPreventivas.forEach((medida: string) => {
        doc.fillColor('#334155').fontSize(9).text(`• ${medida}`, {
          indent: 10
        });
      });

      doc.moveDown();

      doc.fillColor('#111827').fontSize(9.5).text('Plano de acao:');

      doc.fillColor('#334155').fontSize(9).text(item.planoAcao, {
        align: 'justify'
      });

      doc.moveDown(0.8);

      doc.fillColor('#111827').fontSize(9.5).text('Possiveis consequencias:');

      item.possiveisConsequencias.forEach((consequencia: string) => {
        doc.fillColor('#334155').fontSize(9).text(`• ${consequencia}`, {
          indent: 10
        });
      });

      doc.moveDown(0.8);

      doc.fillColor('#111827').fontSize(9.5).text('Evidencias requeridas:');

      item.evidenciasRequeridas.forEach((evidencia: string) => {
        doc.fillColor('#334155').fontSize(9).text(`• ${evidencia}`, {
          indent: 10
        });
      });

      doc.moveDown(0.8);

      doc.fillColor('#111827').fontSize(9.5).text('Criterio de avaliacao:');

      doc.fillColor('#334155').fontSize(9).text(item.criterioAvaliacao, {
        align: 'justify'
      });

      doc.moveDown(1.5);
    });

    doc.addPage();

    doc.fillColor(azul).fontSize(17).text('2. Declaracao tecnica');
    doc.moveDown();

    doc.fillColor('#111827').fontSize(10.5).text(
      'O presente inventario deve ser analisado em conjunto com os demais documentos de gestao de riscos ocupacionais da empresa, servindo como base para planejamento, acompanhamento e revisao das medidas de controle relacionadas aos fatores psicossociais do trabalho.',
      { align: 'justify' }
    );

    doc.moveDown(4);

    doc.strokeColor('#cbd5e1').moveTo(150, doc.y).lineTo(450, doc.y).stroke();
    doc.moveDown();

    doc.fillColor('#111827').fontSize(11).text(
      campanha.empresa.consultoria.responsavelTecnico || '',
      { align: 'center' }
    );

    doc.fontSize(9).fillColor(cinza).text(
      `Registro Profissional: ${campanha.empresa.consultoria.registroProfissional || ''}`,
      { align: 'center' }
    );

    doc.text(campanha.empresa.consultoria.razaoSocial, {
      align: 'center'
    });

    doc.text(`CNPJ: ${campanha.empresa.consultoria.cnpj}`, {
      align: 'center'
    });

    doc.end();

    return {
      arquivo: nomeArquivo,
      caminho: caminhoArquivo
    };
  }

  static async gerarPgrPsicossocial(campanhaId: string) {
    const matriz = await MatrixService.gerarMatrizCampanha(campanhaId);

    const campanha = await prisma.campanha.findUnique({
      where: { id: campanhaId },
      include: {
        empresa: {
          include: {
            consultoria: true
          }
        }
      }
    });

    if (!campanha) {
      throw new Error('Campanha nao encontrada.');
    }

    const pasta = path.resolve(__dirname, '../../relatorios');

    if (!fs.existsSync(pasta)) {
      fs.mkdirSync(pasta);
    }

    const nomeArquivo = `pgr-psicossocial-${campanhaId}.pdf`;
    const caminhoArquivo = path.join(pasta, nomeArquivo);

    const doc = new PDFDocument({
      margin: 45,
      size: 'A4'
    });

    doc.pipe(fs.createWriteStream(caminhoArquivo));

    const azul = '#232d37';
    const cinza = '#64748b';

    function titulo(texto: string) {
      doc.moveDown(1);
      doc.fontSize(16).fillColor(azul).text(texto);
      doc.moveDown(0.5);
      doc.moveTo(45, doc.y).lineTo(550, doc.y).strokeColor('#cbd5e1').stroke();
      doc.moveDown(1);
    }

    doc.rect(0, 0, 595, 160).fill(azul);

    doc.fillColor('#ffffff').fontSize(23).text(
      'PGR PSICOSSOCIAL',
      45,
      55,
      { align: 'center' }
    );

    doc.fontSize(12).text(
      'Programa de Gerenciamento de Riscos Psicossociais Relacionados ao Trabalho',
      45,
      90,
      { align: 'center' }
    );

    doc.fillColor('#111827').fontSize(11);
    doc.text(`Empresa: ${campanha.empresa.razaoSocial}`, 65, 210);
    doc.text(`CNPJ: ${campanha.empresa.cnpj || 'Nao informado'}`, 65, 235);
    doc.text(`Campanha: ${campanha.titulo}`, 65, 260);
    doc.text(`Data de emissao: ${new Date().toLocaleDateString('pt-BR')}`, 65, 285);
    doc.text(`Consultoria responsavel: ${campanha.empresa.consultoria.razaoSocial}`, 65, 310);

    doc.fillColor(cinza).fontSize(10).text(
      'Documento tecnico elaborado para apoio ao gerenciamento dos fatores de risco psicossociais no ambito da gestao de riscos ocupacionais da empresa.',
      65,
      360,
      { width: 460, align: 'justify' }
    );

    doc.addPage();

    titulo('1. Objetivo');

    doc.fillColor('#111827').fontSize(10.5).text(
      'Este documento tem como objetivo apresentar a estrutura de gerenciamento dos fatores de risco psicossociais relacionados ao trabalho, com base nos resultados da avaliacao psicossocial aplicada, inventario de riscos, matriz de classificacao, medidas preventivas e plano de acao recomendado.',
      { align: 'justify' }
    );

    titulo('2. Metodologia de avaliacao');

    doc.text(
      'A avaliacao foi realizada por meio de questionario estruturado, utilizando escala Likert de 5 pontos, com perguntas positivas, negativas e neutras. As perguntas positivas utilizam escala invertida, permitindo que a media final represente maior exposicao ao risco psicossocial.',
      { align: 'justify' }
    );

    doc.moveDown();

    doc.text(
      'A classificacao considera media ponderada, probabilidade, severidade e nivel de risco. Os fatores sao classificados em baixo, moderado, alto ou critico, permitindo priorizacao tecnica das medidas de controle.',
      { align: 'justify' }
    );

    titulo('3. Criterios de classificacao');

    doc.fontSize(9.5).fillColor('#334155');
    doc.text('BAIXO: risco controlado, com necessidade de acompanhamento periodico.');
    doc.text('MODERADO: risco em observacao, com necessidade de medidas preventivas.');
    doc.text('ALTO: risco relevante, com necessidade de acao prioritaria.');
    doc.text('CRITICO: risco elevado, com necessidade de acao imediata e registro formal das evidencias.');

    doc.addPage();

    titulo('4. Inventario consolidado de riscos psicossociais');

    matriz.forEach((item, index) => {
      if (doc.y > 690) {
        doc.addPage();
      }

      doc.fillColor(azul).fontSize(11.5).text(`${index + 1}. ${item.fatorRisco}`);

      doc.fillColor('#334155').fontSize(9);
      doc.text(`Fonte geradora: ${item.fonteGeradora}`);
      doc.text(`Grupo exposto: ${item.grupoExposto}`);
      doc.text(`Probabilidade: ${item.probabilidade}`);
      doc.text(`Severidade: ${item.severidade}`);
      doc.text(`Nivel de risco: ${item.nivelRisco}`);
      doc.text(`Classificacao: ${item.classificacao}`);
      doc.text(`Prioridade: ${item.prioridade}`);
      doc.text(`Prazo recomendado: ${item.prazoRecomendado}`);
      doc.text(`Responsavel sugerido: ${item.responsavelSugerido}`);

      doc.moveDown(0.5);
    });

    doc.addPage();

    titulo('5. Plano de acao preventivo e corretivo');

    matriz.forEach((item, index) => {
      if (doc.y > 660) {
        doc.addPage();
      }

      doc.fillColor(azul).fontSize(11).text(`${index + 1}. ${item.fatorRisco}`);

      doc.fillColor('#111827').fontSize(9.5).text('Medidas recomendadas:');

      item.medidasPreventivas.forEach((medida: string) => {
        doc.fillColor('#334155').fontSize(9).text(`• ${medida}`, {
          indent: 10
        });
      });

      doc.moveDown(0.5);

      doc.fillColor('#111827').fontSize(9.5).text('Evidencias requeridas:');

      item.evidenciasRequeridas.forEach((evidencia: string) => {
        doc.fillColor('#334155').fontSize(9).text(`• ${evidencia}`, {
          indent: 10
        });
      });

      doc.moveDown(0.5);

      doc.fillColor('#111827').fontSize(9.5).text('Plano de acao:');
      doc.fillColor('#334155').fontSize(9).text(item.planoAcao, {
        align: 'justify'
      });

      doc.moveDown(1.2);
    });

    doc.addPage();

    titulo('6. Monitoramento e revisao');

    doc.fillColor('#111827').fontSize(10.5).text(
      'Recomenda-se que os fatores de risco psicossociais sejam monitorados periodicamente, considerando indicadores internos como absenteismo, rotatividade, afastamentos, relatos internos, pesquisas de clima, registros de conflitos e evidencias das medidas implantadas.',
      { align: 'justify' }
    );

    doc.moveDown();

    doc.text(
      'A reavaliacao deve ser realizada sempre que houver alteracoes significativas na organizacao do trabalho, mudancas estruturais, aumento de afastamentos, indicios de agravamento dos fatores psicossociais ou necessidade de atualizacao do plano de acao.',
      { align: 'justify' }
    );

    titulo('7. Conclusao tecnica');

    const criticos = matriz.filter((item) => item.classificacao === 'CRITICO').length;
    const altos = matriz.filter((item) => item.classificacao === 'ALTO').length;

    doc.text(
      `A avaliacao identificou ${criticos} fator(es) classificados como criticos e ${altos} fator(es) classificados como altos. Recomenda-se a formalizacao e execucao do plano de acao, com definicao de responsaveis, prazos, evidencias e reavaliacao periodica dos fatores identificados.`,
      { align: 'justify' }
    );

    doc.moveDown(4);

    doc.strokeColor('#cbd5e1').moveTo(150, doc.y).lineTo(450, doc.y).stroke();

    doc.moveDown();

doc.fillColor('#111827').fontSize(11).text(
  campanha.empresa.consultoria.responsavelTecnico || '',
  {
    align: 'center'
  }
);

doc
  .fontSize(10)
  .fillColor('#334155')
  .text(
    campanha.empresa.consultoria.cargoFuncao || '',
    {
      align: 'center'
    }
  );

doc
  .fontSize(9)
  .fillColor(cinza)
  .text(
    `Registro Profissional: ${campanha.empresa.consultoria.registroProfissional || ''}`,
    {
      align: 'center'
    }
  );

doc.moveDown(1.5);

doc
  .fontSize(9)
  .fillColor('#111827')
  .text(
    campanha.empresa.consultoria.razaoSocial,
    {
      align: 'center'
    }
  );

doc
  .fillColor('#334155')
  .text(
    `CNPJ: ${campanha.empresa.consultoria.cnpj}`,
    {
      align: 'center'
    }
  );

doc.text(
  campanha.empresa.consultoria.endereco || '',
  {
    align: 'center'
  }
);

doc.text(
  campanha.empresa.consultoria.cidadeUf || '',
  {
    align: 'center'
  }
);

doc.text(
  campanha.empresa.consultoria.telefone || '',
  {
    align: 'center'
  }
);

doc.text(
  campanha.empresa.consultoria.email || '',
  {
    align: 'center'
  }
);

doc.moveDown(2);

doc
  .fillColor(cinza)
  .fontSize(8)
  .text(
    'Documento gerado automaticamente pelo sistema psicossocial do Grupo Ricardo Vilela.',
    {
      align: 'center'
    }
  );
    doc.end();

    return {
      arquivo: nomeArquivo,
      caminho: caminhoArquivo
    };
  }
}