import mongoose from 'mongoose';

const skillItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
      maxlength: [60, 'Skill name cannot exceed 60 characters'],
    },
    context: {
      type: String,
      trim: true,
      default: '',
      maxlength: [140, 'Skill context cannot exceed 140 characters'],
    },
    focusLevel: {
      type: String,
      enum: ['Primary Focus', 'Hands-on Practice', 'Working Knowledge'],
      default: 'Hands-on Practice',
    },
  },
  { _id: false }
);

const skillSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: [true, 'Category is required'],
      unique: true,
      trim: true,
      enum: ['Frontend', 'Backend', 'Database', 'Tools'],
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [240, 'Description cannot exceed 240 characters'],
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
    items: {
      type: [skillItemSchema],
      required: true,
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'Skill category must contain at least one skill item',
      },
    },
  },
  {
    timestamps: true,
  }
);

skillSchema.index({ displayOrder: 1 });

const Skill = mongoose.model('Skill', skillSchema);

export default Skill;
