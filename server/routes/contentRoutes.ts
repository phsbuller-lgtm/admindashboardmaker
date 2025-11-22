import express from 'express';
import {
  getAllContent,
  getContentBySection,
  createContent,
  updateContent,
  deleteContent,
} from '../controllers/contentController';
import { contentValidation } from '../middleware/validators';

const router = express.Router();

router.get('/', getAllContent);
router.get('/:section', getContentBySection);
router.post('/', contentValidation, createContent);
router.patch('/:section', updateContent);
router.delete('/:section', deleteContent);

export default router;
