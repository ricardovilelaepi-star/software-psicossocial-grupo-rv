import { Router } from 'express';
import { DimensaoController } from '../controllers/dimensao.controller';

const router = Router();

router.post('/', DimensaoController.create);
router.get('/', DimensaoController.list);

export default router;