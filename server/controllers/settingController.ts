import { Request, Response } from 'express';
import Setting from '../models/Setting';
import { asyncHandler } from '../middleware/errorHandler';

export const getAllSettings = asyncHandler(async (req: Request, res: Response) => {
  const settings = await Setting.find();
  res.json(settings);
});

export const getSettingByKey = asyncHandler(async (req: Request, res: Response) => {
  const setting = await Setting.findOne({ key: req.params.key });
  
  if (!setting) {
    return res.status(404).json({
      success: false,
      message: 'Setting not found',
    });
  }
  
  res.json(setting);
});

export const createSetting = asyncHandler(async (req: Request, res: Response) => {
  const setting = await Setting.findOneAndUpdate(
    { key: req.body.key },
    { value: req.body.value },
    { new: true, upsert: true, runValidators: true }
  );
  
  res.status(setting ? 200 : 201).json(setting);
});

export const deleteSetting = asyncHandler(async (req: Request, res: Response) => {
  const setting = await Setting.findOneAndDelete({ key: req.params.key });
  
  if (!setting) {
    return res.status(404).json({
      success: false,
      message: 'Setting not found',
    });
  }
  
  res.json({
    success: true,
    message: 'Setting deleted successfully',
  });
});
