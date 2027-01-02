const mongoose = require('mongoose');

const SubmissionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['partner', 'volunteer', 'support', 'admissions', 'newsletter'],
      required: true,
    },
    name: { type: String, trim: true, default: '' },
    email: { type: String, required: true, trim: true, lowercase: true },
    organization: { type: String, trim: true, default: '' },
    message: { type: String, trim: true, default: '' },
    status: {
      type: String,
      enum: ['new', 'reviewed', 'archived'],
      default: 'new',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Submission', SubmissionSchema);
