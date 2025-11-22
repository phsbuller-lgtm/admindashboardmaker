import express from 'express';
import {
  getAllTeamMembers,
  getTeamMemberById,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
} from '../controllers/teamController';
import { teamMemberValidation, idValidation } from '../middleware/validators';

const router = express.Router();

router.get('/', getAllTeamMembers);
router.get('/:id', idValidation, getTeamMemberById);
router.post('/', teamMemberValidation, createTeamMember);
router.patch('/:id', idValidation, updateTeamMember);
router.delete('/:id', idValidation, deleteTeamMember);

export default router;
