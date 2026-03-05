import mongoose from 'mongoose';

const statsSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
        workouts: { type: Number, default: 0 },
        calories: { type: Number, default: 0 },
        weight: { type: Number, default: 0 },
        streak: { type: Number, default: 0 },
        height: { type: Number, default: 0 },
    },
    { timestamps: true }
);

const Stats = mongoose.model('Stats', statsSchema);
export default Stats;
