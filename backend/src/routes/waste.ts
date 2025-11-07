import { Router } from 'express';
import { WasteController } from '../controllers/WasteController';
import { authMiddleware } from '../middlewares/auth';

const router = Router();

// Rota pública para receber dados da balança
router.post('/record', WasteController.recordWaste);

// Rotas protegidas
router.use(authMiddleware);
router.get('/by-period', WasteController.getWasteByPeriod);
router.get('/by-category', WasteController.getWasteByCategory);
router.get('/high-waste-days', WasteController.getHighWasteDays);

export default router;