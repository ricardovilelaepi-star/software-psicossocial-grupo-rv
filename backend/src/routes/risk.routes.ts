import { Router } from 'express';
import { RiskController } from '../controllers/risk.controller';

const router = Router();

router.post('/calcular-dimensao', RiskController.calcularPorDimensao);

export default router;