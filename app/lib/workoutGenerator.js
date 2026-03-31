// FitForge Workout Generator
// Generates weekly workout splits based on experience, equipment, and available days

const EXERCISE_DB = {
  // CHEST
  bench_press: { name: 'Barbell Bench Press', muscle: 'chest', equipment: 'gym', compound: true },
  incline_db_press: { name: 'Incline Dumbbell Press', muscle: 'chest', equipment: 'gym', compound: true },
  chest_fly: { name: 'Cable Chest Fly', muscle: 'chest', equipment: 'gym', compound: false },
  push_ups: { name: 'Push-Ups', muscle: 'chest', equipment: 'none', compound: true },
  diamond_pushups: { name: 'Diamond Push-Ups', muscle: 'chest', equipment: 'none', compound: true },
  incline_pushups: { name: 'Incline Push-Ups', muscle: 'chest', equipment: 'minimal', compound: true },
  db_bench_press: { name: 'Dumbbell Bench Press', muscle: 'chest', equipment: 'minimal', compound: true },
  db_fly: { name: 'Dumbbell Fly', muscle: 'chest', equipment: 'minimal', compound: false },

  // BACK
  barbell_row: { name: 'Barbell Row', muscle: 'back', equipment: 'gym', compound: true },
  pull_ups: { name: 'Pull-Ups', muscle: 'back', equipment: 'minimal', compound: true },
  lat_pulldown: { name: 'Lat Pulldown', muscle: 'back', equipment: 'gym', compound: true },
  seated_row: { name: 'Seated Cable Row', muscle: 'back', equipment: 'gym', compound: true },
  db_row: { name: 'Dumbbell Row', muscle: 'back', equipment: 'minimal', compound: true },
  face_pull: { name: 'Face Pull', muscle: 'back', equipment: 'gym', compound: false },
  superman: { name: 'Superman Hold', muscle: 'back', equipment: 'none', compound: false },
  inverted_row: { name: 'Inverted Row', muscle: 'back', equipment: 'minimal', compound: true },

  // SHOULDERS
  ohp: { name: 'Overhead Press', muscle: 'shoulders', equipment: 'gym', compound: true },
  db_shoulder_press: { name: 'Dumbbell Shoulder Press', muscle: 'shoulders', equipment: 'minimal', compound: true },
  lateral_raise: { name: 'Lateral Raise', muscle: 'shoulders', equipment: 'minimal', compound: false },
  front_raise: { name: 'Front Raise', muscle: 'shoulders', equipment: 'minimal', compound: false },
  pike_pushups: { name: 'Pike Push-Ups', muscle: 'shoulders', equipment: 'none', compound: true },
  rear_delt_fly: { name: 'Rear Delt Fly', muscle: 'shoulders', equipment: 'minimal', compound: false },

  // BICEPS
  barbell_curl: { name: 'Barbell Curl', muscle: 'biceps', equipment: 'gym', compound: false },
  db_curl: { name: 'Dumbbell Curl', muscle: 'biceps', equipment: 'minimal', compound: false },
  hammer_curl: { name: 'Hammer Curl', muscle: 'biceps', equipment: 'minimal', compound: false },
  chin_ups: { name: 'Chin-Ups', muscle: 'biceps', equipment: 'minimal', compound: true },
  concentration_curl: { name: 'Concentration Curl', muscle: 'biceps', equipment: 'minimal', compound: false },

  // TRICEPS
  tricep_pushdown: { name: 'Tricep Pushdown', muscle: 'triceps', equipment: 'gym', compound: false },
  skull_crusher: { name: 'Skull Crusher', muscle: 'triceps', equipment: 'gym', compound: false },
  overhead_ext: { name: 'Overhead Tricep Extension', muscle: 'triceps', equipment: 'minimal', compound: false },
  dips: { name: 'Dips', muscle: 'triceps', equipment: 'minimal', compound: true },
  close_grip_pushups: { name: 'Close-Grip Push-Ups', muscle: 'triceps', equipment: 'none', compound: true },
  bench_dips: { name: 'Bench Dips', muscle: 'triceps', equipment: 'none', compound: true },

  // LEGS - QUADS
  squat: { name: 'Barbell Squat', muscle: 'quads', equipment: 'gym', compound: true },
  leg_press: { name: 'Leg Press', muscle: 'quads', equipment: 'gym', compound: true },
  leg_extension: { name: 'Leg Extension', muscle: 'quads', equipment: 'gym', compound: false },
  goblet_squat: { name: 'Goblet Squat', muscle: 'quads', equipment: 'minimal', compound: true },
  bodyweight_squat: { name: 'Bodyweight Squat', muscle: 'quads', equipment: 'none', compound: true },
  lunges: { name: 'Walking Lunges', muscle: 'quads', equipment: 'none', compound: true },
  bulgarian_split: { name: 'Bulgarian Split Squat', muscle: 'quads', equipment: 'minimal', compound: true },
  jump_squats: { name: 'Jump Squats', muscle: 'quads', equipment: 'none', compound: true },

  // LEGS - HAMSTRINGS / GLUTES
  rdl: { name: 'Romanian Deadlift', muscle: 'hamstrings', equipment: 'gym', compound: true },
  leg_curl: { name: 'Leg Curl', muscle: 'hamstrings', equipment: 'gym', compound: false },
  hip_thrust: { name: 'Hip Thrust', muscle: 'glutes', equipment: 'gym', compound: true },
  glute_bridge: { name: 'Glute Bridge', muscle: 'glutes', equipment: 'none', compound: true },
  db_rdl: { name: 'Dumbbell RDL', muscle: 'hamstrings', equipment: 'minimal', compound: true },
  single_leg_deadlift: { name: 'Single Leg Deadlift', muscle: 'hamstrings', equipment: 'none', compound: true },

  // LEGS - CALVES
  calf_raise: { name: 'Standing Calf Raise', muscle: 'calves', equipment: 'gym', compound: false },
  seated_calf_raise: { name: 'Seated Calf Raise', muscle: 'calves', equipment: 'gym', compound: false },
  bw_calf_raise: { name: 'Bodyweight Calf Raise', muscle: 'calves', equipment: 'none', compound: false },

  // CORE
  plank: { name: 'Plank', muscle: 'core', equipment: 'none', compound: false },
  hanging_leg_raise: { name: 'Hanging Leg Raise', muscle: 'core', equipment: 'minimal', compound: false },
  cable_crunch: { name: 'Cable Crunch', muscle: 'core', equipment: 'gym', compound: false },
  russian_twist: { name: 'Russian Twist', muscle: 'core', equipment: 'none', compound: false },
  mountain_climbers: { name: 'Mountain Climbers', muscle: 'core', equipment: 'none', compound: false },
  bicycle_crunch: { name: 'Bicycle Crunches', muscle: 'core', equipment: 'none', compound: false },
  dead_bug: { name: 'Dead Bug', muscle: 'core', equipment: 'none', compound: false },

  // COMPOUND FULL BODY
  deadlift: { name: 'Deadlift', muscle: 'back', equipment: 'gym', compound: true },
  clean_and_press: { name: 'Clean and Press', muscle: 'shoulders', equipment: 'gym', compound: true },
  burpees: { name: 'Burpees', muscle: 'full_body', equipment: 'none', compound: true },
};

function getEquipmentFilter(equipmentAccess) {
  switch (equipmentAccess) {
    case 'gym': return ['gym', 'minimal', 'none'];
    case 'home':
    case 'minimal': return ['minimal', 'none'];
    case 'none':
    default: return ['none'];
  }
}

function getExercisesForMuscle(muscle, equipmentAccess, count = 3) {
  const allowed = getEquipmentFilter(equipmentAccess);
  const exercises = Object.values(EXERCISE_DB)
    .filter(e => e.muscle === muscle && allowed.includes(e.equipment))
    .sort((a, b) => (b.compound ? 1 : 0) - (a.compound ? 1 : 0)); // compounds first

  return exercises.slice(0, count);
}

function getSetsReps(experience, goal, isCompound) {
  if (goal === 'strength') {
    return isCompound
      ? { sets: experience === 'beginner' ? 3 : 4, reps: '4-6', rest: '3-4 min' }
      : { sets: 3, reps: '6-8', rest: '2 min' };
  }
  if (goal === 'muscle_gain') {
    return isCompound
      ? { sets: experience === 'beginner' ? 3 : 4, reps: '8-10', rest: '2-3 min' }
      : { sets: 3, reps: '10-12', rest: '60-90 sec' };
  }
  if (goal === 'fat_loss') {
    return isCompound
      ? { sets: 3, reps: '12-15', rest: '60 sec' }
      : { sets: 3, reps: '15-20', rest: '45 sec' };
  }
  // general / recomp
  return isCompound
    ? { sets: 3, reps: '8-12', rest: '90 sec' }
    : { sets: 3, reps: '10-15', rest: '60 sec' };
}

function buildDayExercises(muscles, equipment, experience, goal) {
  const exercises = [];
  const countPerMuscle = experience === 'beginner' ? 2 : 3;

  muscles.forEach(muscle => {
    const muscleExercises = getExercisesForMuscle(muscle, equipment, countPerMuscle);
    muscleExercises.forEach(ex => {
      const { sets, reps, rest } = getSetsReps(experience, goal, ex.compound);
      exercises.push({
        name: ex.name,
        muscle: ex.muscle,
        sets,
        reps,
        rest,
        isCompound: ex.compound,
      });
    });
  });

  return exercises;
}

const SPLIT_TEMPLATES = {
  // 2 days
  2: {
    name: 'Full Body (2-Day)',
    days: [
      { name: 'Full Body A', muscles: ['chest', 'back', 'quads', 'shoulders', 'core'] },
      { name: 'Full Body B', muscles: ['back', 'hamstrings', 'glutes', 'biceps', 'triceps', 'core'] },
    ],
  },
  // 3 days
  3: {
    name: 'Full Body (3-Day)',
    days: [
      { name: 'Full Body A', muscles: ['chest', 'back', 'quads', 'core'] },
      { name: 'Full Body B', muscles: ['shoulders', 'hamstrings', 'glutes', 'biceps', 'triceps'] },
      { name: 'Full Body C', muscles: ['chest', 'back', 'quads', 'shoulders', 'core'] },
    ],
  },
  // 4 days
  4: {
    name: 'Upper / Lower (4-Day)',
    days: [
      { name: 'Upper Body A', muscles: ['chest', 'back', 'shoulders', 'biceps', 'triceps'] },
      { name: 'Lower Body A', muscles: ['quads', 'hamstrings', 'glutes', 'calves', 'core'] },
      { name: 'Upper Body B', muscles: ['chest', 'back', 'shoulders', 'biceps', 'triceps'] },
      { name: 'Lower Body B', muscles: ['quads', 'hamstrings', 'glutes', 'calves', 'core'] },
    ],
  },
  // 5 days
  5: {
    name: 'Push / Pull / Legs / Upper / Lower',
    days: [
      { name: 'Push', muscles: ['chest', 'shoulders', 'triceps'] },
      { name: 'Pull', muscles: ['back', 'biceps'] },
      { name: 'Legs', muscles: ['quads', 'hamstrings', 'glutes', 'calves'] },
      { name: 'Upper Body', muscles: ['chest', 'back', 'shoulders', 'biceps', 'triceps'] },
      { name: 'Lower Body', muscles: ['quads', 'hamstrings', 'glutes', 'calves', 'core'] },
    ],
  },
  // 6 days
  6: {
    name: 'Push / Pull / Legs (x2)',
    days: [
      { name: 'Push A', muscles: ['chest', 'shoulders', 'triceps'] },
      { name: 'Pull A', muscles: ['back', 'biceps'] },
      { name: 'Legs A', muscles: ['quads', 'hamstrings', 'glutes', 'calves'] },
      { name: 'Push B', muscles: ['chest', 'shoulders', 'triceps'] },
      { name: 'Pull B', muscles: ['back', 'biceps', 'core'] },
      { name: 'Legs B', muscles: ['quads', 'hamstrings', 'glutes', 'calves', 'core'] },
    ],
  },
};

export function generateWorkoutPlan(profile) {
  const { workoutDays, equipment, experience, goal } = profile;
  const days = Math.min(Math.max(workoutDays, 2), 6);
  const template = SPLIT_TEMPLATES[days];

  const plan = {
    splitName: template.name,
    daysPerWeek: days,
    days: template.days.map(day => ({
      name: day.name,
      exercises: buildDayExercises(day.muscles, equipment, experience, goal),
    })),
  };

  return plan;
}

export const WEEKDAY_LABELS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
