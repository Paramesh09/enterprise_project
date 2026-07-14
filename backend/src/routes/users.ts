import { Router } from 'express';
import authMiddleware from '../middleware/auth';
import permit from '../middleware/roles';
import userController from '../controllers/userController';

const router = Router();

router.use(authMiddleware);
router.get('/', permit('admin', 'manager'), userController.list);
router.get('/me', userController.me);

export default router;
