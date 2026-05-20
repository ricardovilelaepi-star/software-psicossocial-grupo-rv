import { Router } from 'express';
import { CampanhaController } from '../controllers/campanha.controller';

const router = Router();

router.post('/', CampanhaController.create);
router.get('/', CampanhaController.list);

export default router;