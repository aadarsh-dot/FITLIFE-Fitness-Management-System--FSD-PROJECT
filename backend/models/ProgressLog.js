import mongoose from 'mongoose';

const progressLogSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        date: { type: String, required: true },          // e.g. "Mar 2"
        weight: { type: Number, default: null },
        calories: { type: Number, default: 0 },
        workouts: { type: Number, default: 0 },
    },
    { timestamps: true }
);

// one entry per user per date
progressLogSchema.index({ userId: 1, date: 1 }, { unique: true });

const ProgressLog = mongoose.model('ProgressLog', progressLogSchema);
export default ProgressLog;
