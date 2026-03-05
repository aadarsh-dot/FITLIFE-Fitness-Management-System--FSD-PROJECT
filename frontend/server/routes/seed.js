import express from 'express';
import Workout from '../models/Workout.js';

const router = express.Router();

const workoutPlans = [
    {
        id: 1,
        title: 'Fat Burner Extreme',
        category: 'Weight Loss',
        level: 'Intermediate',
        duration: '30 mins',
        image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        description: 'High intensity interval training to maximize calorie burn.',
        videoId: 'ml6cT4AZdqI',
        exercises: [
            { name: 'Burpees', sets: '3', reps: '15', guide: 'Start standing, drop to pushup, jump back up.' },
            { name: 'Mountain Climbers', sets: '3', reps: '45 secs', guide: 'Plank position, alternate knee to chest rapidly.' },
            { name: 'Jump Squats', sets: '3', reps: '20', guide: 'Squat down and explode upwards, landing softly.' },
            { name: 'High Knees', sets: '3', reps: '1 min', guide: 'Run in place bringing knees as high as possible.' },
            { name: 'Plank Jacks', sets: '3', reps: '30 secs', guide: 'Plank position, jump feet in and out.' },
        ],
    },
    {
        id: 2,
        title: 'Muscle Builder Pro',
        category: 'Muscle Gain',
        level: 'Advanced',
        duration: '60 mins',
        image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        description: 'Strength training focused on hypertrophy and power.',
        videoId: 'UItWltVZZmE',
        exercises: [
            { name: 'Deadlifts', sets: '4', reps: '8', guide: 'Hinge at hips, keep back straight, lift bar from ground.' },
            { name: 'Bench Press', sets: '4', reps: '10', guide: 'Lower bar to chest, press up explosively.' },
            { name: 'Pull-ups', sets: '3', reps: 'AMRAP', guide: 'Hang from bar, pull chin over bar, lower fully.' },
            { name: 'Overhead Press', sets: '3', reps: '12', guide: 'Press bar from shoulders to overhead lockout.' },
            { name: 'Barbell Rows', sets: '3', reps: '10', guide: 'Bent over row, pull bar to lower chest.' },
        ],
    },
    {
        id: 3,
        title: 'Yoga for Beginners',
        category: 'Flexibility',
        level: 'Beginner',
        duration: '45 mins',
        image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        description: 'Gentle flow to improve flexibility and reduce stress.',
        videoId: 'sTANio_2E0Q',
        exercises: [
            { name: 'Downward Dog', sets: '3', reps: '30 secs', guide: 'Inverted V shape, hips high, heels towards mat.' },
            { name: 'Warrior II', sets: '2', reps: '45 secs/side', guide: 'Lunge stance, arms parallel to floor, gaze forward.' },
            { name: 'Cat-Cow', sets: '2', reps: '1 min', guide: 'Arch back up (cat) and sink belly down (cow).' },
            { name: 'Tree Pose', sets: '2', reps: '30 secs/side', guide: 'Balance on one leg, foot on inner thigh.' },
            { name: "Child's Pose", sets: '1', reps: '2 mins', guide: 'Kneel wide, forehead to mat, arms extended.' },
        ],
    },
    {
        id: 4,
        title: 'Elite Athlete Conditioning',
        category: 'Athlete',
        level: 'Advanced',
        duration: '75 mins',
        image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        description: 'Sports-specific training to improve agility, power, and explosiveness.',
        videoId: 'eI_L8cT-M_E',
        exercises: [
            { name: 'Box Jumps', sets: '4', reps: '10', guide: 'Jump explosively onto a box, land soft.' },
            { name: 'Power Cleans', sets: '5', reps: '5', guide: 'Explosive lift from floor to shoulders.' },
            { name: 'Sprints', sets: '6', reps: '50m', guide: 'Max effort sprint with full recovery.' },
            { name: 'Plyo Pushups', sets: '3', reps: '12', guide: 'Explosive pushup, lifting hands off ground.' },
            { name: 'Agility Ladder', sets: '4', reps: '1 min', guide: 'Quick footwork drills through ladder.' },
        ],
    },
    {
        id: 5,
        title: 'Marathon Runner Prep',
        category: 'Endurance',
        level: 'Intermediate',
        duration: '90 mins',
        image: 'https://images.unsplash.com/photo-1452626038306-3aae5e271e15?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        description: 'Long distance endurance training with strength components.',
        videoId: 'E_6jK9ndq7o',
        exercises: [
            { name: 'Long Run', sets: '1', reps: '10 km', guide: 'Steady state moderate pace run.' },
            { name: 'Lunges', sets: '3', reps: '20/leg', guide: 'Step forward, lower hip, keep torso upright.' },
            { name: 'Plank', sets: '3', reps: '2 mins', guide: 'Hold core tight, flat back.' },
            { name: 'Step-ups', sets: '3', reps: '15/leg', guide: 'Step onto bench, drive knee up.' },
            { name: 'Calf Raises', sets: '3', reps: '25', guide: 'Lift heels off ground, hold at top.' },
        ],
    },
];

// GET /api/seed  - seeds workout data into MongoDB Atlas
router.get('/', async (req, res) => {
    try {
        const count = await Workout.countDocuments();
        if (count > 0) {
            return res.json({ message: `Database already seeded with ${count} workouts. No changes made.` });
        }

        await Workout.insertMany(workoutPlans);
        res.json({ message: `✅ Seeded ${workoutPlans.length} workouts into MongoDB Atlas successfully!` });
    } catch (err) {
        console.error('Seed error:', err);
        res.status(500).json({ error: 'Failed to seed database: ' + err.message });
    }
});

// GET /api/seed/force  - force re-seed (drops existing and re-inserts)
router.get('/force', async (req, res) => {
    try {
        await Workout.deleteMany({});
        await Workout.insertMany(workoutPlans);
        res.json({ message: `✅ Force-seeded ${workoutPlans.length} workouts into MongoDB Atlas!` });
    } catch (err) {
        console.error('Force seed error:', err);
        res.status(500).json({ error: 'Failed to force seed: ' + err.message });
    }
});

export default router;
