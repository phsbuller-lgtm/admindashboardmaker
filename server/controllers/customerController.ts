import { Request, Response } from 'express';
import Customer from '../models/Customer';
import { asyncHandler } from '../middleware/errorHandler';

export const getAllCustomers = asyncHandler(async (req: Request, res: Response) => {
  const customers = await Customer.find().sort({ createdAt: -1 });
  res.json(customers);
});

export const getCustomerById = asyncHandler(async (req: Request, res: Response) => {
  const customer = await Customer.findById(req.params.id);
  
  if (!customer) {
    return res.status(404).json({
      success: false,
      message: 'Customer not found',
    });
  }
  
  res.json(customer);
});

export const createCustomer = asyncHandler(async (req: Request, res: Response) => {
  const customer = await Customer.create(req.body);
  res.status(201).json(customer);
});

export const updateCustomer = asyncHandler(async (req: Request, res: Response) => {
  const customer = await Customer.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  
  if (!customer) {
    return res.status(404).json({
      success: false,
      message: 'Customer not found',
    });
  }
  
  res.json(customer);
});

export const deleteCustomer = asyncHandler(async (req: Request, res: Response) => {
  const customer = await Customer.findByIdAndDelete(req.params.id);
  
  if (!customer) {
    return res.status(404).json({
      success: false,
      message: 'Customer not found',
    });
  }
  
  res.json({
    success: true,
    message: 'Customer deleted successfully',
  });
});
