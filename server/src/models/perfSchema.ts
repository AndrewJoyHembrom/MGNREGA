import mongoose from "mongoose";

const performanceSchema = new mongoose.Schema(
  {
    state: { type: String, required: true, index: true },
    district: { type: String, required: true, index: true },
    month: { type: Number, required: true },
    year: { type: Number, required: true },
    fundsAllocated: Number,
    fundsUtilized: Number,
    workdaysGenerated: Number,
    personsEmployed: Number,
  },
  { timestamps: true }
);

performanceSchema.index({ district: 1, year: 1, month: 1 }, { unique: true });

export const DistrictPerformance = mongoose.model(
  "DistrictPerformance",
  performanceSchema
);

