import express from 'express';
import {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
} from '../controllers/orderController';
import { orderValidation, idValidation } from '../middleware/validators';

const router = express.Router();

router.get('/', getAllOrders);
router.get('/:id', idValidation, getOrderById);
router.post('/', orderValidation, createOrder);
router.patch('/:id', idValidation, updateOrder);
router.delete('/:id', idValidation, deleteOrder);

export default router;
