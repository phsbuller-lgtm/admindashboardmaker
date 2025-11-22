import mongoose, { Schema, Document } from 'mongoose';

export interface ICustomer extends Document {
  name: string;
  email: string;
  phone: string;
  company?: string;
  type: 'B2B' | 'B2C';
  address?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CustomerSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    company: {
      type: String,
      default: null,
    },
    type: {
      type: String,
      required: [true, 'Customer type is required'],
      enum: ['B2B', 'B2C'],
    },
    address: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

CustomerSchema.index({ email: 1 });
CustomerSchema.index({ type: 1 });

export default mongoose.model<ICustomer>('Customer', CustomerSchema);
