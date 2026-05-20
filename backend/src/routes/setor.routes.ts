import { Router } from 'express';
import { SetorController } from '../controllers/setor.controller';

const router = Router();

router.post('/', SetorController.create);
router.get('/', SetorController.list);

export default router;