import { Request, Response } from 'express';
import TeamMember from '../models/TeamMember';
import { asyncHandler } from '../middleware/errorHandler';

export const getAllTeamMembers = asyncHandler(async (req: Request, res: Response) => {
  const teamMembers = await TeamMember.find().sort({ createdAt: -1 });
  res.json(teamMembers);
});

export const getTeamMemberById = asyncHandler(async (req: Request, res: Response) => {
  const teamMember = await TeamMember.findById(req.params.id);
  
  if (!teamMember) {
    return res.status(404).json({
      success: false,
      message: 'Team member not found',
    });
  }
  
  res.json(teamMember);
});

export const createTeamMember = asyncHandler(async (req: Request, res: Response) => {
  const teamMember = await TeamMember.create(req.body);
  res.status(201).json(teamMember);
});

export const updateTeamMember = asyncHandler(async (req: Request, res: Response) => {
  const teamMember = await TeamMember.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  
  if (!teamMember) {
    return res.status(404).json({
      success: false,
      message: 'Team member not found',
    });
  }
  
  res.json(teamMember);
});

export const deleteTeamMember = asyncHandler(async (req: Request, res: Response) => {
  const teamMember = await TeamMember.findByIdAndDelete(req.params.id);
  
  if (!teamMember) {
    return res.status(404).json({
      success: false,
      message: 'Team member not found',
    });
  }
  
  res.json({
    success: true,
    message: 'Team member deleted successfully',
  });
});
