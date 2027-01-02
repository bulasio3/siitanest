const mongoose = require('mongoose');

const PillarSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    icon: {
      type: String,
      enum: ['home', 'graduation', 'wrench', 'heart', 'sprout', 'book'],
      default: 'heart',
    },
    shortDescription: { type: String, required: true, trim: true, maxlength: 320 },
    fullDetails: { type: String, trim: true, maxlength: 1200, default: '' },
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Pillar', PillarSchema);
