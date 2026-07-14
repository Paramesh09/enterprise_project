import { Router } from 'express';
import authMiddleware from '../middleware/auth';
import permit from '../middleware/roles';
import taskController from '../controllers/taskController';

const router = Router();

router.use(authMiddleware);
router.get('/', taskController.list);
router.get('/:id', taskController.get);
router.post('/', permit('admin', 'manager'), taskController.create);
router.put('/:id', permit('admin', 'manager'), taskController.update);
router.delete('/:id', permit('admin', 'manager'), taskController.remove);
router.post('/:id/comments', taskController.addComment);

export default router;
