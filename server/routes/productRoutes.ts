import express from 'express';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController';
import { productValidation, idValidation } from '../middleware/validators';

const router = express.Router();

router.get('/', getAllProducts);
router.get('/:id', idValidation, getProductById);
router.post('/', productValidation, createProduct);
router.patch('/:id', idValidation, updateProduct);
router.delete('/:id', idValidation, deleteProduct);

export default router;
