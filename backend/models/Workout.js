import mongoose from 'mongoose';

const exerciseSchema = new mongoose.Schema({
    name: { type: String, required: true },
    sets: { type: String, default: '' },
    reps: { type: String, default: '' },
    guide: { type: String, default: '' },
});

const workoutSchema = new mongoose.Schema(
    {
        id: { type: Number, unique: true, required: true },
        title: { type: String, required: true, trim: true },
        category: { type: String, required: true },
        level: { type: String, required: true },
        duration: { type: String, required: true },
        image: { type: String, default: '' },
        description: { type: String, default: '' },
        videoId: { type: String, default: '' },
        exercises: { type: [exerciseSchema], default: [] },
    },
    { timestamps: true }
);

const Workout = mongoose.model('Workout', workoutSchema);
export default Workout;
