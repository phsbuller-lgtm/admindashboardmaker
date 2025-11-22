import express from 'express';
import {
  getAllSettings,
  getSettingByKey,
  createSetting,
  deleteSetting,
} from '../controllers/settingController';
import { settingValidation } from '../middleware/validators';

const router = express.Router();

router.get('/', getAllSettings);
router.get('/:key', getSettingByKey);
router.post('/', settingValidation, createSetting);
router.delete('/:key', deleteSetting);

export default router;
