export const workoutPlans = [
    // WEIGHT LOSS
    {
        id: 1, title: 'Fat Burner Extreme', category: 'Weight Loss', level: 'Intermediate', duration: '30 mins',
        image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
        description: 'High intensity interval training to maximize calorie burn.', videoId: 'ml6cT4AZdqI',
        exercises: [{ name: 'Burpees', sets: '3', reps: '15', guide: 'Drop to pushup, jump back up.' }, { name: 'Mountain Climbers', sets: '3', reps: '45 secs', guide: 'Plank, alternate knee to chest.' }, { name: 'Jump Squats', sets: '3', reps: '20', guide: 'Squat and explode upward.' }, { name: 'High Knees', sets: '3', reps: '1 min', guide: 'Run in place, knees high.' }, { name: 'Plank Jacks', sets: '3', reps: '30 secs', guide: 'Plank, jump feet in and out.' }]
    },
    {
        id: 6, title: 'Cardio Blast', category: 'Weight Loss', level: 'Beginner', duration: '25 mins',
        image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=800&q=80',
        description: 'Low impact cardio session perfect for beginners.', videoId: 'VHyGqsPOUHs',
        exercises: [{ name: 'Jumping Jacks', sets: '3', reps: '1 min', guide: 'Jump legs wide, arms overhead.' }, { name: 'Step Touches', sets: '3', reps: '1 min', guide: 'Step side to side rhythmically.' }, { name: 'Arm Circles', sets: '2', reps: '30 secs', guide: 'Big circles forward and back.' }, { name: 'Knee Raises', sets: '3', reps: '20', guide: 'Lift alternating knees to waist.' }, { name: 'March in Place', sets: '3', reps: '1 min', guide: 'Pump arms as you march.' }]
    },
    {
        id: 7, title: 'Tabata Shred', category: 'Weight Loss', level: 'Advanced', duration: '20 mins',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80',
        description: '20-second bursts of max effort with 10-second rest cycles.', videoId: 'pqZBj9hBRo0',
        exercises: [{ name: 'Tabata Sprints', sets: '8', reps: '20 secs', guide: 'Sprint as fast as possible.' }, { name: 'Squat Thrusters', sets: '8', reps: '20 secs', guide: 'Squat then press overhead.' }, { name: 'Skater Jumps', sets: '8', reps: '20 secs', guide: 'Lateral jumps, one leg landing.' }, { name: 'Push-up Burpees', sets: '8', reps: '20 secs', guide: 'Burpee with full push-up.' }, { name: 'Plank to Downdog', sets: '8', reps: '20 secs', guide: 'Alternate plank and downdog.' }]
    },
    {
        id: 8, title: 'Belly Fat Destroyer', category: 'Weight Loss', level: 'Intermediate', duration: '35 mins',
        image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80',
        description: 'Core and cardio combo targeting stubborn belly fat.', videoId: 'BKCfPsk_T_Q',
        exercises: [{ name: 'Bicycle Crunches', sets: '3', reps: '20', guide: 'Elbow to opposite knee alternating.' }, { name: 'Flutter Kicks', sets: '3', reps: '45 secs', guide: 'Lie flat, small flutter kicks.' }, { name: 'Russian Twists', sets: '3', reps: '20', guide: 'Sit, lean back, rotate torso.' }, { name: 'V-Ups', sets: '3', reps: '15', guide: 'Lift legs and chest simultaneously.' }, { name: 'Dead Bug', sets: '3', reps: '10/side', guide: 'Lower opposite arm and leg.' }]
    },
    {
        id: 9, title: 'Jump Rope Cardio', category: 'Weight Loss', level: 'Beginner', duration: '20 mins',
        image: 'https://images.unsplash.com/photo-1607962837359-5e7e89f86776?auto=format&fit=crop&w=800&q=80',
        description: 'Fun jump rope session that torches calories fast.', videoId: 'u3zgHI8QnqE',
        exercises: [{ name: 'Basic Jump', sets: '5', reps: '1 min', guide: 'Both feet together, steady rhythm.' }, { name: 'Alternate Foot', sets: '4', reps: '1 min', guide: 'Alternate feet like jogging.' }, { name: 'High Knees Jump', sets: '3', reps: '30 secs', guide: 'Jump rope with high knees.' }, { name: 'Double Unders', sets: '3', reps: '20', guide: 'Rope passes twice per jump.' }, { name: 'Rest Walk', sets: '5', reps: '30 secs', guide: 'Walk and recover between sets.' }]
    },

    // MUSCLE GAIN
    {
        id: 2, title: 'Muscle Builder Pro', category: 'Muscle Gain', level: 'Advanced', duration: '60 mins',
        image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
        description: 'Strength training focused on hypertrophy and power.', videoId: 'UItWltVZZmE',
        exercises: [{ name: 'Deadlifts', sets: '4', reps: '8', guide: 'Hinge at hips, back straight.' }, { name: 'Bench Press', sets: '4', reps: '10', guide: 'Lower bar to chest, press up.' }, { name: 'Pull-ups', sets: '3', reps: 'AMRAP', guide: 'Pull chin over bar fully.' }, { name: 'Overhead Press', sets: '3', reps: '12', guide: 'Press bar from shoulders up.' }, { name: 'Barbell Rows', sets: '3', reps: '10', guide: 'Pull bar to lower chest.' }]
    },
    {
        id: 10, title: 'Push Day Power', category: 'Muscle Gain', level: 'Intermediate', duration: '50 mins',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
        description: 'Chest, shoulders and triceps focused push session.', videoId: 'gey73xiS8F4',
        exercises: [{ name: 'Incline Bench Press', sets: '4', reps: '10', guide: 'Press from incline angle.' }, { name: 'Dumbbell Flyes', sets: '3', reps: '12', guide: 'Arc dumbbells wide and back.' }, { name: 'Lateral Raises', sets: '4', reps: '15', guide: 'Raise arms to shoulder height.' }, { name: 'Tricep Dips', sets: '3', reps: '12', guide: 'Dip down and press up.' }, { name: 'Arnold Press', sets: '3', reps: '12', guide: 'Rotate palms as you press.' }]
    },
    {
        id: 11, title: 'Pull Day Mass', category: 'Muscle Gain', level: 'Intermediate', duration: '50 mins',
        image: 'https://images.unsplash.com/photo-1583454155184-870a1f63aebc?auto=format&fit=crop&w=800&q=80',
        description: 'Back and biceps session for maximum mass building.', videoId: 'eGo4IYlbE5g',
        exercises: [{ name: 'Wide Grip Pull-ups', sets: '4', reps: '8', guide: 'Wide grip, full range.' }, { name: 'Cable Rows', sets: '4', reps: '12', guide: 'Row to lower chest, squeeze.' }, { name: 'Face Pulls', sets: '3', reps: '15', guide: 'Pull to face level, elbows high.' }, { name: 'Hammer Curls', sets: '3', reps: '12', guide: 'Neutral grip curl up.' }, { name: 'Concentration Curls', sets: '3', reps: '12', guide: 'Elbow on thigh, curl slowly.' }]
    },
    {
        id: 12, title: 'Leg Day Gains', category: 'Muscle Gain', level: 'Advanced', duration: '55 mins',
        image: 'https://images.unsplash.com/photo-1574680178050-55c6a6a96e0a?auto=format&fit=crop&w=800&q=80',
        description: 'Heavy leg session for serious quad and glute growth.', videoId: 'u5DGxA4PnXY',
        exercises: [{ name: 'Back Squats', sets: '5', reps: '5', guide: 'Bar on traps, deep squat.' }, { name: 'Romanian Deadlift', sets: '4', reps: '10', guide: 'Hinge hips, feel hamstring stretch.' }, { name: 'Leg Press', sets: '4', reps: '12', guide: 'Feet shoulder-width, press full range.' }, { name: 'Walking Lunges', sets: '3', reps: '20', guide: 'Big steps forward, torso upright.' }, { name: 'Leg Curls', sets: '3', reps: '15', guide: 'Curl heels to glutes.' }]
    },
    {
        id: 13, title: 'Beginner Strength', category: 'Muscle Gain', level: 'Beginner', duration: '40 mins',
        image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80',
        description: 'Foundation strength routine for beginners with bodyweight moves.', videoId: 'vc1E5CfRfos',
        exercises: [{ name: 'Push-ups', sets: '3', reps: '10', guide: 'Chest to floor, full extension.' }, { name: 'Bodyweight Squats', sets: '3', reps: '15', guide: 'Sit back and down.' }, { name: 'Glute Bridges', sets: '3', reps: '15', guide: 'Lift hips off floor, squeeze.' }, { name: 'Plank Hold', sets: '3', reps: '30 secs', guide: 'Straight line head to heel.' }, { name: 'Inverted Rows', sets: '3', reps: '10', guide: 'Pull chest to bar.' }]
    },

    // FLEXIBILITY
    {
        id: 3, title: 'Yoga for Beginners', category: 'Flexibility', level: 'Beginner', duration: '45 mins',
        image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&w=800&q=80',
        description: 'Gentle flow to improve flexibility and reduce stress.', videoId: 'sTANio_2E0Q',
        exercises: [{ name: 'Downward Dog', sets: '3', reps: '30 secs', guide: 'Hips high, heels down.' }, { name: 'Warrior II', sets: '2', reps: '45 secs/side', guide: 'Arms parallel to floor.' }, { name: 'Cat-Cow', sets: '2', reps: '1 min', guide: 'Arch and sink the back.' }, { name: 'Tree Pose', sets: '2', reps: '30 secs/side', guide: 'Foot on inner thigh.' }, { name: "Child's Pose", sets: '1', reps: '2 mins', guide: 'Forehead to mat, arms forward.' }]
    },
    {
        id: 14, title: 'Full Body Stretch', category: 'Flexibility', level: 'Beginner', duration: '30 mins',
        image: 'https://images.unsplash.com/photo-1562088287-bde35a1ea917?auto=format&fit=crop&w=800&q=80',
        description: 'Head-to-toe stretching routine to ease tight muscles.', videoId: 'g_tea8ZNk5A',
        exercises: [{ name: 'Neck Rolls', sets: '2', reps: '30 secs', guide: 'Slowly roll neck each direction.' }, { name: 'Shoulder Cross Stretch', sets: '2', reps: '30 secs/side', guide: 'Pull arm across chest.' }, { name: 'Hip Flexor Lunge', sets: '2', reps: '45 secs/side', guide: 'Knee down, sink hips forward.' }, { name: 'Seated Hamstring', sets: '2', reps: '45 secs/side', guide: 'Reach toward toes, keep back flat.' }, { name: 'Pigeon Pose', sets: '2', reps: '1 min/side', guide: 'Shin across, hips square.' }]
    },
    {
        id: 15, title: 'Mobility Flow', category: 'Flexibility', level: 'Intermediate', duration: '35 mins',
        image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
        description: 'Dynamic mobility work to improve joint range of motion.', videoId: '-9YGWiMvz7A',
        exercises: [{ name: "World's Greatest Stretch", sets: '3', reps: '5/side', guide: 'Lunge, rotate, reach overhead.' }, { name: 'Hip Circles', sets: '2', reps: '10/side', guide: 'Big slow hip rotations.' }, { name: 'Thoracic Rotations', sets: '2', reps: '10/side', guide: 'Rotate upper back open.' }, { name: 'Ankle Circles', sets: '2', reps: '15/side', guide: 'Full circle each direction.' }, { name: 'Leg Swings', sets: '2', reps: '15/side', guide: 'Front-back and side swings.' }]
    },
    {
        id: 16, title: 'Pilates Core Flow', category: 'Flexibility', level: 'Intermediate', duration: '40 mins',
        image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
        description: 'Pilates-inspired routine combining core strength and flexibility.', videoId: 'K7BOwCsFGhI',
        exercises: [{ name: 'Roll Down', sets: '2', reps: '8', guide: 'Articulate spine down slowly.' }, { name: 'Single Leg Stretch', sets: '3', reps: '10/side', guide: 'Curl up, pull knee in.' }, { name: 'Swimming', sets: '3', reps: '30 secs', guide: 'Flutter arms and legs.' }, { name: 'Mermaid Stretch', sets: '2', reps: '30 secs/side', guide: 'Reach arm over, side bend.' }, { name: 'Spine Twist', sets: '2', reps: '8/side', guide: 'Sit tall, twist from waist.' }]
    },
    {
        id: 17, title: 'Post-Workout Cooldown', category: 'Flexibility', level: 'Beginner', duration: '15 mins',
        image: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?auto=format&fit=crop&w=800&q=80',
        description: 'Essential cooldown stretches to speed up recovery.', videoId: 'ZqLHMErGVd8',
        exercises: [{ name: 'Standing Quad Stretch', sets: '1', reps: '45 secs/side', guide: 'Pull heel to glutes.' }, { name: 'Standing Calf Stretch', sets: '1', reps: '45 secs/side', guide: 'Heel down, lean forward.' }, { name: 'Chest Opener', sets: '1', reps: '45 secs', guide: 'Clasp hands behind back, open chest.' }, { name: 'Seated Spinal Twist', sets: '1', reps: '45 secs/side', guide: 'Cross leg, rotate toward it.' }, { name: 'Supine Knees to Chest', sets: '1', reps: '1 min', guide: 'Hug knees in, rock gently.' }]
    },

    // ENDURANCE
    {
        id: 5, title: 'Marathon Runner Prep', category: 'Endurance', level: 'Intermediate', duration: '90 mins',
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
        description: 'Long distance endurance training with strength components.', videoId: 'kVnyY17VS9Y',
        exercises: [{ name: 'Long Run', sets: '1', reps: '10 km', guide: 'Steady state moderate pace.' }, { name: 'Lunges', sets: '3', reps: '20/leg', guide: 'Step forward, torso upright.' }, { name: 'Plank', sets: '3', reps: '2 mins', guide: 'Flat back, core tight.' }, { name: 'Step-ups', sets: '3', reps: '15/leg', guide: 'Drive knee up on step.' }, { name: 'Calf Raises', sets: '3', reps: '25', guide: 'Lift heels, hold at top.' }]
    },
    {
        id: 18, title: 'Beginner 5K Trainer', category: 'Endurance', level: 'Beginner', duration: '45 mins',
        image: 'https://images.unsplash.com/photo-1461897104016-0b3b00cc81ee?auto=format&fit=crop&w=800&q=80',
        description: 'Run-walk intervals to build your base for a 5K race.', videoId: 'kFtEBWiNXaA',
        exercises: [{ name: 'Warm Up Walk', sets: '1', reps: '5 mins', guide: 'Brisk walk to warm up.' }, { name: 'Run 1 min / Walk 2 min', sets: '8', reps: '3 mins', guide: 'Run easy, walk recovery.' }, { name: 'Cool Down Walk', sets: '1', reps: '5 mins', guide: 'Slow walk to cool down.' }, { name: 'Calf Raises', sets: '2', reps: '20', guide: 'Strengthen ankles post-run.' }, { name: 'Hamstring Stretch', sets: '2', reps: '45 secs/side', guide: 'Reach toward toes.' }]
    },
    {
        id: 19, title: 'Cyclist Power Session', category: 'Endurance', level: 'Advanced', duration: '75 mins',
        image: 'https://images.unsplash.com/photo-1471506480208-91b3a4cc78be?auto=format&fit=crop&w=800&q=80',
        description: 'High-volume cycling with strength intervals for endurance athletes.', videoId: 'orIef0L_dZg',
        exercises: [{ name: 'Steady Ride', sets: '1', reps: '30 mins', guide: 'Zone 2 heart rate pace.' }, { name: 'Sprint Intervals', sets: '6', reps: '30 secs', guide: 'Max effort sprint, 2 min rest.' }, { name: 'Hip Flexor Stretch', sets: '2', reps: '1 min/side', guide: 'Open hips post-cycle.' }, { name: 'Glute Bridges', sets: '3', reps: '20', guide: 'Activate glutes for power.' }, { name: 'Foam Roll Quads', sets: '2', reps: '1 min/side', guide: 'Slow roll, pause on tight spots.' }]
    },
    {
        id: 20, title: 'Swim and Run Combo', category: 'Endurance', level: 'Intermediate', duration: '60 mins',
        image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=800&q=80',
        description: 'Cross-training combining swimming and running for total endurance.', videoId: 'gh4pMqQBnpE',
        exercises: [{ name: 'Swim Laps', sets: '1', reps: '1 km', guide: 'Freestyle at moderate pace.' }, { name: 'Transition Run', sets: '1', reps: '3 km', guide: 'Run immediately after swim.' }, { name: 'Shoulder Rolls', sets: '2', reps: '30 secs', guide: 'Loosen swim muscles.' }, { name: 'Hip Bridge March', sets: '3', reps: '20', guide: 'Bridge, march alternating knees.' }, { name: 'Calf Stretch', sets: '2', reps: '45 secs/side', guide: 'Lean into wall, heel down.' }]
    },
    {
        id: 21, title: 'Rowing Machine Blast', category: 'Endurance', level: 'Advanced', duration: '40 mins',
        image: 'https://images.unsplash.com/photo-1519311965067-36d3e5f33d39?auto=format&fit=crop&w=800&q=80',
        description: 'Full body rowing intervals to build aerobic capacity.', videoId: 'H0r_sFPDKLY',
        exercises: [{ name: '2000m Row', sets: '1', reps: '2000m', guide: 'Hold consistent split time.' }, { name: 'Row Sprints', sets: '6', reps: '250m', guide: 'Max power, 90-sec rest.' }, { name: 'Lat Pulldowns', sets: '3', reps: '12', guide: 'Complement rowing muscles.' }, { name: 'Seated Row', sets: '3', reps: '12', guide: 'Pull to waist, squeeze back.' }, { name: 'Wrist Flexor Stretch', sets: '2', reps: '30 secs', guide: 'Extend arm, pull fingers back.' }]
    },

    // ATHLETE
    {
        id: 4, title: 'Elite Athlete Conditioning', category: 'Athlete', level: 'Advanced', duration: '75 mins',
        image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80',
        description: 'Sports-specific training for agility, power, and explosiveness.', videoId: 'l0gDqsSUtWo',
        exercises: [{ name: 'Box Jumps', sets: '4', reps: '10', guide: 'Jump onto box, land soft.' }, { name: 'Power Cleans', sets: '5', reps: '5', guide: 'Explosive lift to shoulders.' }, { name: 'Sprints', sets: '6', reps: '50m', guide: 'Max effort, full recovery.' }, { name: 'Plyo Pushups', sets: '3', reps: '12', guide: 'Hands leave ground.' }, { name: 'Agility Ladder', sets: '4', reps: '1 min', guide: 'Quick footwork drills.' }]
    },
    {
        id: 22, title: 'Speed and Agility Drill', category: 'Athlete', level: 'Advanced', duration: '50 mins',
        image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=800&q=80',
        description: 'Cone drills and ladder work to sharpen sports speed.', videoId: 'YaI1KAkFXQs',
        exercises: [{ name: 'T-Drill', sets: '5', reps: '3 reps', guide: 'Cone pattern, max speed.' }, { name: 'Ladder In-In-Out', sets: '4', reps: '2 passes', guide: 'Two feet in each box.' }, { name: 'Broad Jumps', sets: '4', reps: '8', guide: 'Explosive forward jump.' }, { name: 'Reactive Shuffles', sets: '4', reps: '30 secs', guide: 'Shuffle on command signal.' }, { name: 'Bounding', sets: '3', reps: '30m', guide: 'Exaggerated running strides.' }]
    },
    {
        id: 23, title: 'Sport Specific Strength', category: 'Athlete', level: 'Intermediate', duration: '60 mins',
        image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=800&q=80',
        description: 'Functional strength movements modeled after real sport demands.', videoId: 'tTkKJeOfBEA',
        exercises: [{ name: 'Single Leg Squat', sets: '3', reps: '10/side', guide: 'Control descent, drive up.' }, { name: 'Cable Rotation', sets: '3', reps: '12/side', guide: 'Rotate against resistance.' }, { name: 'Med Ball Slams', sets: '4', reps: '10', guide: 'Overhead slam full force.' }, { name: 'Lateral Bound', sets: '4', reps: '8/side', guide: 'Explosive sideways jump.' }, { name: 'Pallof Press', sets: '3', reps: '12/side', guide: 'Press straight out, resist rotation.' }]
    },
    {
        id: 24, title: 'Explosive Power Circuit', category: 'Athlete', level: 'Advanced', duration: '45 mins',
        image: 'https://images.unsplash.com/photo-1567598508481-65985588e295?auto=format&fit=crop&w=800&q=80',
        description: 'Peak power circuit designed for explosive sport performance.', videoId: 'oEgdMu3JSCE',
        exercises: [{ name: 'Hang Cleans', sets: '5', reps: '4', guide: 'Pull from hang, full extension.' }, { name: 'Depth Jumps', sets: '4', reps: '6', guide: 'Drop off box, rebound up.' }, { name: 'Kettlebell Swings', sets: '4', reps: '15', guide: 'Hinge and drive hips.' }, { name: 'Plyometric Lunges', sets: '3', reps: '10/side', guide: 'Jump and switch legs.' }, { name: 'Medicine Ball Chest Pass', sets: '3', reps: '12', guide: 'Explosive push to wall.' }]
    },
    {
        id: 25, title: 'Recovery and Prehab', category: 'Athlete', level: 'Beginner', duration: '30 mins',
        image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=800&q=80',
        description: 'Targeted recovery routine to keep athletes injury-free.', videoId: 'L_xrDAtykMI',
        exercises: [{ name: 'Foam Roll IT Band', sets: '2', reps: '1 min/side', guide: 'Slow roll outer thigh.' }, { name: 'Band Pull-Aparts', sets: '3', reps: '20', guide: 'Pull band horizontally apart.' }, { name: 'Monster Walks', sets: '3', reps: '15/side', guide: 'Band around knees, side step.' }, { name: 'Rotator Cuff Circles', sets: '2', reps: '15/side', guide: 'Light band, rotator pattern.' }, { name: 'Nordic Hamstring', sets: '3', reps: '6', guide: 'Kneel, lower slowly forward.' }]
    },
];

export const dietPlans = [
    {
        id: 1, title: 'Keto Kickstart', goal: 'Weight Loss', calories: '1500 kcal',
        image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 2, title: 'High Protein Power', goal: 'Muscle Gain', calories: '2800 kcal',
        image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80'
    }
];

export const userStats = { workoutsThisWeek: 4, caloriesBurned: 1250, weight: 75, streak: 5 };

export const wholeFoods = [
    { name: 'Chicken Breast', protein: 31, carbs: 0, fat: 3.6, calories: 165, unit: '100g' },
    { name: 'Salmon', protein: 20, carbs: 0, fat: 13, calories: 208, unit: '100g' },
    { name: 'Eggs (Large)', protein: 6, carbs: 0.6, fat: 5, calories: 78, unit: '1 egg' },
    { name: 'Brown Rice', protein: 2.6, carbs: 23, fat: 0.9, calories: 111, unit: '100g' },
    { name: 'Oats', protein: 16.9, carbs: 66, fat: 6.9, calories: 389, unit: '100g' },
    { name: 'Sweet Potato', protein: 1.6, carbs: 20, fat: 0.1, calories: 86, unit: '100g' },
    { name: 'Avocado', protein: 2, carbs: 9, fat: 15, calories: 160, unit: '100g' },
    { name: 'Almonds', protein: 21, carbs: 22, fat: 49, calories: 575, unit: '100g' },
    { name: 'Broccoli', protein: 2.8, carbs: 7, fat: 0.4, calories: 34, unit: '100g' },
    { name: 'Spinach', protein: 2.9, carbs: 3.6, fat: 0.4, calories: 23, unit: '100g' },
    { name: 'Greek Yogurt', protein: 10, carbs: 3.6, fat: 0.4, calories: 59, unit: '100g' },
    { name: 'Banana', protein: 1.1, carbs: 22.8, fat: 0.3, calories: 89, unit: '100g' }
];
