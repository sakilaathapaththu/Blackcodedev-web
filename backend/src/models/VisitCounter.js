import mongoose from 'mongoose';

/** A single document holding the site-wide visit total. No visitor data is stored. */
const VisitCounterSchema = new mongoose.Schema(
  {
    _id: { type: String },
    count: { type: Number, default: 0 },
  },
  { versionKey: false },
);

export const VisitCounter =
  mongoose.models.VisitCounter ?? mongoose.model('VisitCounter', VisitCounterSchema);
