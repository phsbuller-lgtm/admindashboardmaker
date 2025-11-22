import { body, param, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

export const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array(),
    });
  }
  next();
};

export const productValidation = [
  body('name').trim().notEmpty().withMessage('Product name is required'),
  body('category')
    .notEmpty()
    .withMessage('Category is required')
    .isIn(['Edible Salt', 'Salt Lamps', 'Wellness', 'Spa Products', 'Cooking', 'Wholesale', 'Halotherapy'])
    .withMessage('Invalid category'),
  body('price').notEmpty().withMessage('Price is required'),
  body('stock').isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  validate,
];

export const customerValidation = [
  body('name').trim().notEmpty().withMessage('Customer name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').trim().notEmpty().withMessage('Phone number is required'),
  body('type').isIn(['B2B', 'B2C']).withMessage('Type must be B2B or B2C'),
  validate,
];

export const orderValidation = [
  body('customerId').notEmpty().withMessage('Customer ID is required'),
  body('productId').notEmpty().withMessage('Product ID is required'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('totalPrice').notEmpty().withMessage('Total price is required'),
  validate,
];

export const teamMemberValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('role').trim().notEmpty().withMessage('Role is required'),
  body('bio').trim().notEmpty().withMessage('Bio is required'),
  body('email').optional().isEmail().withMessage('Valid email required'),
  validate,
];

export const contentValidation = [
  body('section')
    .notEmpty()
    .withMessage('Section is required')
    .isIn(['mission', 'vision', 'about'])
    .withMessage('Invalid section'),
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('content').trim().notEmpty().withMessage('Content is required'),
  validate,
];

export const contactValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('message').trim().notEmpty().withMessage('Message is required'),
  validate,
];

export const settingValidation = [
  body('key').trim().notEmpty().withMessage('Setting key is required'),
  body('value').trim().notEmpty().withMessage('Setting value is required'),
  validate,
];

export const idValidation = [
  param('id').isMongoId().withMessage('Invalid ID format'),
  validate,
];
