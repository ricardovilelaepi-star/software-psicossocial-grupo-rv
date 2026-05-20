import { Router } from 'express';
import { MatrixController } from '../controllers/matrix.controller';

const router = Router();

router.post('/gerar', MatrixController.gerarMatriz);

export default router;