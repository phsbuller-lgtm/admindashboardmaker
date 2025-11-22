import { Request, Response } from 'express';
import Content from '../models/Content';
import { asyncHandler } from '../middleware/errorHandler';

export const getAllContent = asyncHandler(async (req: Request, res: Response) => {
  const content = await Content.find();
  res.json(content);
});

export const getContentBySection = asyncHandler(async (req: Request, res: Response) => {
  const content = await Content.findOne({ section: req.params.section });
  
  if (!content) {
    return res.status(404).json({
      success: false,
      message: 'Content not found',
    });
  }
  
  res.json(content);
});

export const createContent = asyncHandler(async (req: Request, res: Response) => {
  const content = await Content.create(req.body);
  res.status(201).json(content);
});

export const updateContent = asyncHandler(async (req: Request, res: Response) => {
  const content = await Content.findOneAndUpdate(
    { section: req.params.section },
    req.body,
    { new: true, runValidators: true, upsert: true }
  );
  
  res.json(content);
});

export const deleteContent = asyncHandler(async (req: Request, res: Response) => {
  const content = await Content.findOneAndDelete({ section: req.params.section });
  
  if (!content) {
    return res.status(404).json({
      success: false,
      message: 'Content not found',
    });
  }
  
  res.json({
    success: true,
    message: 'Content deleted successfully',
  });
});
