import { Request, Response } from 'express';
import ContactSubmission from '../models/ContactSubmission';
import { asyncHandler } from '../middleware/errorHandler';

export const getAllContactSubmissions = asyncHandler(async (req: Request, res: Response) => {
  const submissions = await ContactSubmission.find().sort({ createdAt: -1 });
  res.json(submissions);
});

export const getContactSubmissionById = asyncHandler(async (req: Request, res: Response) => {
  const submission = await ContactSubmission.findById(req.params.id);
  
  if (!submission) {
    return res.status(404).json({
      success: false,
      message: 'Submission not found',
    });
  }
  
  res.json(submission);
});

export const createContactSubmission = asyncHandler(async (req: Request, res: Response) => {
  const submission = await ContactSubmission.create(req.body);
  res.status(201).json({
    success: true,
    message: 'Thank you for contacting us! We will get back to you soon.',
    data: submission,
  });
});

export const deleteContactSubmission = asyncHandler(async (req: Request, res: Response) => {
  const submission = await ContactSubmission.findByIdAndDelete(req.params.id);
  
  if (!submission) {
    return res.status(404).json({
      success: false,
      message: 'Submission not found',
    });
  }
  
  res.json({
    success: true,
    message: 'Submission deleted successfully',
  });
});
