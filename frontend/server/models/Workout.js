import mongoose from 'mongoose';

const exerciseSchema = new mongoose.Schema({
    name: { type: String, required: true },
    sets: { type: String },
    reps: { type: String },
    guide: { type: String },
});

const workoutSchema = new mongoose.Schema(
    {
        id: { type: Number, unique: true, required: true }, // numeric ID for frontend compat
        title: { type: String, required: true, trim: true },
        category: { type: String, required: true },
        level: { type: String, required: true },
        duration: { type: String, required: true },
        image: { type: String },
        description: { type: String },
        videoId: { type: String },
        exercises: { type: [exerciseSchema], default: [] },
    },
    { timestamps: true }
);

const Workout = mongoose.model('Workout', workoutSchema);
export default Workout;
