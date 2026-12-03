import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      required: [true, 'Role title is required'],
      trim: true,
      maxlength: [120, 'Role cannot exceed 120 characters'],
    },
    organization: {
      type: String,
      required: [true, 'Organization or context is required'],
      trim: true,
      maxlength: [120, 'Organization cannot exceed 120 characters'],
    },
    duration: {
      type: String,
      required: [true, 'Duration is required'],
      trim: true,
      maxlength: [80, 'Duration cannot exceed 80 characters'],
    },
    type: {
      type: String,
      enum: ['Leadership', 'Mentorship', 'Facilitation', 'Development'],
      default: 'Leadership',
    },
    current: {
      type: Boolean,
      default: false,
    },
    summary: {
      type: String,
      trim: true,
      maxlength: [320, 'Summary cannot exceed 320 characters'],
    },
    responsibilities: {
      type: [String],
      required: [true, 'At least one responsibility is required'],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'Must include at least one responsibility',
      },
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

experienceSchema.index({ displayOrder: 1 });

const Experience = mongoose.model('Experience', experienceSchema);

export default Experience;
