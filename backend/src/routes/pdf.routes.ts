import { Router } from 'express';
import { PdfController } from '../controllers/pdf.controller';

const router = Router();

router.post(
  '/relatorio-campanha',
  PdfController.gerarRelatorio
);

router.post(
  '/inventario-psicossocial',
  PdfController.gerarInventario
);

router.post(
  '/pgr-psicossocial',
  PdfController.gerarPgrPsicossocial
);

export default router;