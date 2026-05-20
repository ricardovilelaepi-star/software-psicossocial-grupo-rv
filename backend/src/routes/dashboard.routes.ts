import { Router } from 'express';
import { DashboardController } from '../controllers/dashboard.controller';

const router = Router();

router.post('/resumo-campanha', DashboardController.resumoCampanha);

export default router;