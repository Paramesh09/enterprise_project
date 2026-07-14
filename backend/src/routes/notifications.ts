import { Router } from 'express';
import authMiddleware from '../middleware/auth';
import notificationController from '../controllers/notificationController';

const router = Router();
router.use(authMiddleware);
router.get('/', notificationController.list);
router.patch('/:id/read', notificationController.markRead);

export default router;
