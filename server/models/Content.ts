import mongoose, { Schema, Document } from 'mongoose';

export interface IContent extends Document {
  section: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

const ContentSchema: Schema = new Schema(
  {
    section: {
      type: String,
      required: [true, 'Section is required'],
      unique: true,
      enum: ['mission', 'vision', 'about'],
      trim: true,
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
    },
  },
  {
    timestamps: true,
  }
);

ContentSchema.index({ section: 1 });

export default mongoose.model<IContent>('Content', ContentSchema);
