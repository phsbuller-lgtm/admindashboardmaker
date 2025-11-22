import mongoose, { Schema, Document } from 'mongoose';

export interface ISetting extends Document {
  key: string;
  value: string;
  createdAt: Date;
  updatedAt: Date;
}

const SettingSchema: Schema = new Schema(
  {
    key: {
      type: String,
      required: [true, 'Setting key is required'],
      unique: true,
      trim: true,
    },
    value: {
      type: String,
      required: [true, 'Setting value is required'],
    },
  },
  {
    timestamps: true,
  }
);

SettingSchema.index({ key: 1 });

export default mongoose.model<ISetting>('Setting', SettingSchema);
