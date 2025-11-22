import express from 'express';
import productRoutes from './productRoutes';
import customerRoutes from './customerRoutes';
import orderRoutes from './orderRoutes';
import teamRoutes from './teamRoutes';
import contentRoutes from './contentRoutes';
import contactRoutes from './contactRoutes';
import settingRoutes from './settingRoutes';

const router = express.Router();

router.use('/products', productRoutes);
router.use('/customers', customerRoutes);
router.use('/orders', orderRoutes);
router.use('/team', teamRoutes);
router.use('/content', contentRoutes);
router.use('/contact', contactRoutes);
router.use('/settings', settingRoutes);

export default router;
