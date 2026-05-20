import { Router } from 'express';
import { RespostaController } from '../controllers/resposta.controller';

const router = Router();

router.post('/', RespostaController.create);
router.get('/', RespostaController.list);

export default router;