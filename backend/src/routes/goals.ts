import { Router } from 'express';
import { GoalController } from '../controllers/GoalController';
import { authMiddleware, adminMiddleware } from '../middlewares/auth';

const router = Router();

router.use(authMiddleware);

router.get('/', GoalController.index);
router.post('/', adminMiddleware, GoalController.store);
router.put('/:id', adminMiddleware, GoalController.update);
router.delete('/:id', adminMiddleware, GoalController.destroy);

export default router;