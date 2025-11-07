import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';
import { authMiddleware, adminMiddleware } from '../middlewares/auth';

const router = Router();

router.post('/login', AuthController.login);
// Rota de registro protegida - apenas admins podem registrar novos usuários
router.post('/register', authMiddleware, adminMiddleware, AuthController.register);

export default router;