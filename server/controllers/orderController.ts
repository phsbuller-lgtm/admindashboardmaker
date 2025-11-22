import { Request, Response } from 'express';
import Order from '../models/Order';
import { asyncHandler } from '../middleware/errorHandler';

export const getAllOrders = asyncHandler(async (req: Request, res: Response) => {
  const orders = await Order.find()
    .populate('customerId', 'name email')
    .populate('productId', 'name price')
    .sort({ orderDate: -1 });
  res.json(orders);
});

export const getOrderById = asyncHandler(async (req: Request, res: Response) => {
  const order = await Order.findById(req.params.id)
    .populate('customerId', 'name email phone company')
    .populate('productId', 'name price category');
  
  if (!order) {
    return res.status(404).json({
      success: false,
      message: 'Order not found',
    });
  }
  
  res.json(order);
});

export const createOrder = asyncHandler(async (req: Request, res: Response) => {
  const order = await Order.create(req.body);
  const populatedOrder = await Order.findById(order._id)
    .populate('customerId', 'name email')
    .populate('productId', 'name price');
  
  res.status(201).json(populatedOrder);
});

export const updateOrder = asyncHandler(async (req: Request, res: Response) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  )
    .populate('customerId', 'name email')
    .populate('productId', 'name price');
  
  if (!order) {
    return res.status(404).json({
      success: false,
      message: 'Order not found',
    });
  }
  
  res.json(order);
});

export const deleteOrder = asyncHandler(async (req: Request, res: Response) => {
  const order = await Order.findByIdAndDelete(req.params.id);
  
  if (!order) {
    return res.status(404).json({
      success: false,
      message: 'Order not found',
    });
  }
  
  res.json({
    success: true,
    message: 'Order deleted successfully',
  });
});
