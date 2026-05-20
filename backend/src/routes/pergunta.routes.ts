import { Router } from 'express';
import { PerguntaController } from '../controllers/pergunta.controller';

const router = Router();

router.post('/', PerguntaController.create);
router.get('/', PerguntaController.list);

export default router;