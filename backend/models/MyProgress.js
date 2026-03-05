import mongoose from 'mongoose';

const myProgressSchema = new mongoose.Schema(
    {
        userId: {
            type: String,
            required: true,
            unique: true,
        },
        workoutDays: {
            type: Number,
            default: 0,
        },
        foodTrackedDays: {
            type: Number,
            default: 0,
        },
        meals: [
            {
                id: {
                    type: String,
                    required: true,
                },
                name: {
                    type: String,
                    required: true,
                },
                amount: {
                    type: Number,
                    required: true,
                },
                unit: {
                    type: String,
                    default: '100g',
                },
                calories: {
                    type: Number,
                    required: true,
                },
                protein: {
                    type: Number,
                    required: true,
                },
                carbs: {
                    type: Number,
                    required: true,
                },
                fat: {
                    type: Number,
                    required: true,
                },
                date: {
                    type: Date,
                    default: Date.now,
                },
            },
        ],
    },
    { timestamps: true }
);

export default mongoose.model('MyProgress', myProgressSchema);
