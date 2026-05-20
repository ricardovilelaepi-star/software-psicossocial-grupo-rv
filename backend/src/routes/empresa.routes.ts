import { Router } from 'express';
import { EmpresaController } from '../controllers/empresa.controller';

const router = Router();

router.post('/', EmpresaController.create);
router.get('/', EmpresaController.list);

export default router;