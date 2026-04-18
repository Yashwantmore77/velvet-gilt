import { Router } from 'express';
import { getDashboardStats, getAllUsers, toggleUserStatus } from '../controllers/admin.controller.js';
import { protect, adminOnly } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/test-route', (req, res) => res.json({ message: 'Admin Router is working' }));

router.get('/stats', protect, adminOnly, getDashboardStats);
router.get('/users', protect, adminOnly, getAllUsers);
router.patch('/users/:id/toggle-status', protect, adminOnly, toggleUserStatus);

export default router;
