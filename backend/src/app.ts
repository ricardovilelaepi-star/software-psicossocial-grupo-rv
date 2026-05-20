import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

import authRoutes from './routes/auth.routes';
import empresaRoutes from './routes/empresa.routes';
import setorRoutes from './routes/setor.routes';
import campanhaRoutes from './routes/campanha.routes';
import dimensaoRoutes from './routes/dimensao.routes';
import perguntaRoutes from './routes/pergunta.routes';
import respostaRoutes from './routes/resposta.routes';
import riskRoutes from './routes/risk.routes';
import dashboardRoutes from './routes/dashboard.routes';
import pdfRoutes from './routes/pdf.routes';
import matrixRoutes from './routes/matrix.routes';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  return res.json({
    status: 'online',
    sistema: 'Software Psicossocial'
  });
});

app.use('/auth', authRoutes);
app.use('/empresas', empresaRoutes);
app.use('/setores', setorRoutes);
app.use('/campanhas', campanhaRoutes);
app.use('/dimensoes', dimensaoRoutes);
app.use('/perguntas', perguntaRoutes);
app.use('/respostas', respostaRoutes);
app.use('/risk', riskRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/pdf', pdfRoutes);
app.use('/matrix', matrixRoutes);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});