import express from 'express';
import {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from '../controllers/customerController';
import { customerValidation, idValidation } from '../middleware/validators';

const router = express.Router();

router.get('/', getAllCustomers);
router.get('/:id', idValidation, getCustomerById);
router.post('/', customerValidation, createCustomer);
router.patch('/:id', idValidation, updateCustomer);
router.delete('/:id', idValidation, deleteCustomer);

export default router;
