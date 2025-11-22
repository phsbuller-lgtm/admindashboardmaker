import express from 'express';
import {
  getAllContactSubmissions,
  getContactSubmissionById,
  createContactSubmission,
  deleteContactSubmission,
} from '../controllers/contactController';
import { contactValidation, idValidation } from '../middleware/validators';

const router = express.Router();

router.get('/', getAllContactSubmissions);
router.get('/:id', idValidation, getContactSubmissionById);
router.post('/', contactValidation, createContactSubmission);
router.delete('/:id', idValidation, deleteContactSubmission);

export default router;
