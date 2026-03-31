// FitForge Calculation Engine
// BMI, BMR (Mifflin-St Jeor), TDEE, Calorie Target, Macros

export function calculateBMI(weightKg, heightCm) {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  let category = '';
  let color = '';

  if (bmi < 18.5) { category = 'Underweight'; color = '#3B82F6'; }
  else if (bmi < 25) { category = 'Normal'; color = '#00FF87'; }
  else if (bmi < 30) { category = 'Overweight'; color = '#F59E0B'; }
  else { category = 'Obese'; color = '#EF4444'; }

  return { value: Math.round(bmi * 10) / 10, category, color };
}

export function calculateBMR(age, gender, weightKg, heightCm) {
  // Mifflin-St Jeor Equation
  if (gender === 'male') {
    return Math.round(10 * weightKg + 6.25 * heightCm - 5 * age + 5);
  }
  return Math.round(10 * weightKg + 6.25 * heightCm - 5 * age - 161);
}

const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  veryActive: 1.9,
};

export function calculateTDEE(bmr, activityLevel) {
  const multiplier = ACTIVITY_MULTIPLIERS[activityLevel] || 1.55;
  return Math.round(bmr * multiplier);
}

export function calculateCalorieTarget(tdee, goal, weightKg, targetWeight, timeframeWeeks) {
  let adjustment = 0;

  switch (goal) {
    case 'fat_loss':
      // Aim for 0.5-1% body weight loss per week
      adjustment = -500;
      if (targetWeight && timeframeWeeks) {
        const weightDiff = weightKg - targetWeight;
        const weeklyLoss = weightDiff / timeframeWeeks;
        // 1 kg ≈ 7700 calories
        const calcDeficit = Math.round((weeklyLoss * 7700) / 7);
        adjustment = -Math.min(Math.max(calcDeficit, 300), 1000); // Clamp between -300 and -1000
      }
      break;
    case 'muscle_gain':
      adjustment = 300;
      if (targetWeight && timeframeWeeks) {
        const weightDiff = targetWeight - weightKg;
        const weeklyGain = weightDiff / timeframeWeeks;
        const calcSurplus = Math.round((weeklyGain * 7700) / 7);
        adjustment = Math.min(Math.max(calcSurplus, 200), 600);
      }
      break;
    case 'body_recomp':
      adjustment = -100; // Slight deficit
      break;
    case 'strength':
      adjustment = 200; // Slight surplus
      break;
    case 'general_fitness':
    default:
      adjustment = 0;
      break;
  }

  const target = tdee + adjustment;
  return {
    calories: Math.max(1200, Math.round(target)), // Never below 1200
    adjustment,
    isDeficit: adjustment < 0,
    isSurplus: adjustment > 0,
  };
}

export function calculateMacros(calories, goal, weightKg) {
  let proteinPerKg, fatPercent, carbsFromRemainder;

  switch (goal) {
    case 'fat_loss':
      proteinPerKg = 2.2;
      fatPercent = 0.30;
      break;
    case 'muscle_gain':
      proteinPerKg = 2.0;
      fatPercent = 0.25;
      break;
    case 'body_recomp':
      proteinPerKg = 2.2;
      fatPercent = 0.25;
      break;
    case 'strength':
      proteinPerKg = 1.8;
      fatPercent = 0.30;
      break;
    case 'general_fitness':
    default:
      proteinPerKg = 1.6;
      fatPercent = 0.30;
      break;
  }

  const proteinGrams = Math.round(weightKg * proteinPerKg);
  const proteinCalories = proteinGrams * 4;

  const fatCalories = Math.round(calories * fatPercent);
  const fatGrams = Math.round(fatCalories / 9);

  const carbCalories = calories - proteinCalories - fatCalories;
  const carbGrams = Math.round(Math.max(carbCalories, 0) / 4);

  return {
    protein: { grams: proteinGrams, calories: proteinCalories, percentage: Math.round((proteinCalories / calories) * 100) },
    carbs: { grams: carbGrams, calories: Math.max(carbCalories, 0), percentage: Math.round((Math.max(carbCalories, 0) / calories) * 100) },
    fat: { grams: fatGrams, calories: fatCalories, percentage: Math.round((fatCalories / calories) * 100) },
  };
}

export function calculateAll(profile) {
  const { age, gender, weight, height, activityLevel, goal, targetWeight, timeframeWeeks } = profile;

  const bmi = calculateBMI(weight, height);
  const bmr = calculateBMR(age, gender, weight, height);
  const tdee = calculateTDEE(bmr, activityLevel);
  const calorieTarget = calculateCalorieTarget(tdee, goal, weight, targetWeight, timeframeWeeks);
  const macros = calculateMacros(calorieTarget.calories, goal, weight);

  return { bmi, bmr, tdee, calorieTarget, macros };
}
