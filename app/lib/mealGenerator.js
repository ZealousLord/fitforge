// FitForge Meal Plan Generator
// Generates daily meal plans matching calorie + macro targets with dietary preferences

const FOOD_DATABASE = [
  // PROTEINS - Non-Veg
  { name: 'Grilled Chicken Breast', calories: 165, protein: 31, carbs: 0, fat: 3.6, serving: '100g', tags: ['non-veg'], meals: ['lunch', 'dinner'] },
  { name: 'Salmon Fillet', calories: 208, protein: 20, carbs: 0, fat: 13, serving: '100g', tags: ['non-veg'], meals: ['lunch', 'dinner'] },
  { name: 'Turkey Breast', calories: 135, protein: 30, carbs: 0, fat: 1, serving: '100g', tags: ['non-veg'], meals: ['lunch', 'dinner'] },
  { name: 'Lean Ground Beef', calories: 250, protein: 26, carbs: 0, fat: 15, serving: '100g', tags: ['non-veg'], meals: ['lunch', 'dinner'] },
  { name: 'Eggs (3 whole)', calories: 234, protein: 18, carbs: 1.5, fat: 15, serving: '3 eggs', tags: ['non-veg', 'veg'], meals: ['breakfast'] },
  { name: 'Egg Whites (4)', calories: 68, protein: 14, carbs: 1, fat: 0.4, serving: '4 whites', tags: ['non-veg', 'veg'], meals: ['breakfast'] },
  { name: 'Tuna (canned)', calories: 130, protein: 28, carbs: 0, fat: 1, serving: '100g', tags: ['non-veg'], meals: ['lunch', 'snack'] },
  { name: 'Shrimp', calories: 100, protein: 24, carbs: 0.2, fat: 0.3, serving: '100g', tags: ['non-veg'], meals: ['lunch', 'dinner'] },
  { name: 'Chicken Thigh', calories: 209, protein: 26, carbs: 0, fat: 11, serving: '100g', tags: ['non-veg'], meals: ['lunch', 'dinner'] },

  // PROTEINS - Veg / Vegan
  { name: 'Paneer (Cottage Cheese)', calories: 265, protein: 18, carbs: 4, fat: 20, serving: '100g', tags: ['veg'], meals: ['lunch', 'dinner'] },
  { name: 'Tofu (Firm)', calories: 144, protein: 15, carbs: 4, fat: 8, serving: '150g', tags: ['veg', 'vegan'], meals: ['lunch', 'dinner'] },
  { name: 'Chickpeas (Cooked)', calories: 164, protein: 9, carbs: 27, fat: 2.6, serving: '100g', tags: ['veg', 'vegan'], meals: ['lunch', 'dinner'] },
  { name: 'Lentils (Cooked)', calories: 116, protein: 9, carbs: 20, fat: 0.4, serving: '100g', tags: ['veg', 'vegan'], meals: ['lunch', 'dinner'] },
  { name: 'Black Beans', calories: 132, protein: 9, carbs: 24, fat: 0.5, serving: '100g', tags: ['veg', 'vegan'], meals: ['lunch', 'dinner'] },
  { name: 'Greek Yogurt', calories: 100, protein: 17, carbs: 6, fat: 0.7, serving: '170g', tags: ['veg'], meals: ['breakfast', 'snack'] },
  { name: 'Whey Protein Shake', calories: 120, protein: 24, carbs: 3, fat: 1.5, serving: '1 scoop', tags: ['non-veg', 'veg'], meals: ['snack', 'breakfast'] },
  { name: 'Tempeh', calories: 192, protein: 20, carbs: 8, fat: 11, serving: '100g', tags: ['veg', 'vegan'], meals: ['lunch', 'dinner'] },
  { name: 'Edamame', calories: 121, protein: 12, carbs: 9, fat: 5, serving: '100g', tags: ['veg', 'vegan'], meals: ['snack'] },

  // CARBS
  { name: 'Brown Rice', calories: 216, protein: 5, carbs: 45, fat: 1.8, serving: '1 cup cooked', tags: ['veg', 'vegan', 'non-veg'], meals: ['lunch', 'dinner'] },
  { name: 'Sweet Potato', calories: 103, protein: 2, carbs: 24, fat: 0.1, serving: '1 medium', tags: ['veg', 'vegan', 'non-veg'], meals: ['lunch', 'dinner'] },
  { name: 'Oatmeal', calories: 150, protein: 5, carbs: 27, fat: 2.5, serving: '40g dry', tags: ['veg', 'vegan', 'non-veg'], meals: ['breakfast'] },
  { name: 'Whole Wheat Bread', calories: 140, protein: 7, carbs: 24, fat: 2, serving: '2 slices', tags: ['veg', 'vegan', 'non-veg'], meals: ['breakfast', 'snack'] },
  { name: 'Quinoa', calories: 222, protein: 8, carbs: 39, fat: 3.5, serving: '1 cup cooked', tags: ['veg', 'vegan', 'non-veg'], meals: ['lunch', 'dinner'] },
  { name: 'Banana', calories: 105, protein: 1.3, carbs: 27, fat: 0.4, serving: '1 medium', tags: ['veg', 'vegan', 'non-veg'], meals: ['breakfast', 'snack'] },
  { name: 'White Rice', calories: 206, protein: 4.3, carbs: 45, fat: 0.4, serving: '1 cup cooked', tags: ['veg', 'vegan', 'non-veg'], meals: ['lunch', 'dinner'] },
  { name: 'Whole Wheat Pasta', calories: 174, protein: 7, carbs: 37, fat: 0.8, serving: '1 cup cooked', tags: ['veg', 'vegan', 'non-veg'], meals: ['lunch', 'dinner'] },
  { name: 'Apple', calories: 95, protein: 0.5, carbs: 25, fat: 0.3, serving: '1 medium', tags: ['veg', 'vegan', 'non-veg'], meals: ['snack'] },
  { name: 'Berries Mix', calories: 85, protein: 1, carbs: 21, fat: 0.5, serving: '150g', tags: ['veg', 'vegan', 'non-veg'], meals: ['breakfast', 'snack'] },

  // FATS
  { name: 'Almonds', calories: 164, protein: 6, carbs: 6, fat: 14, serving: '28g', tags: ['veg', 'vegan', 'non-veg', 'keto'], meals: ['snack'] },
  { name: 'Avocado (half)', calories: 120, protein: 1.5, carbs: 6, fat: 11, serving: '½ avocado', tags: ['veg', 'vegan', 'non-veg', 'keto'], meals: ['breakfast', 'lunch'] },
  { name: 'Peanut Butter', calories: 190, protein: 7, carbs: 7, fat: 16, serving: '2 tbsp', tags: ['veg', 'vegan', 'non-veg', 'keto'], meals: ['breakfast', 'snack'] },
  { name: 'Olive Oil', calories: 119, protein: 0, carbs: 0, fat: 14, serving: '1 tbsp', tags: ['veg', 'vegan', 'non-veg', 'keto'], meals: ['lunch', 'dinner'] },
  { name: 'Walnuts', calories: 185, protein: 4, carbs: 4, fat: 18, serving: '28g', tags: ['veg', 'vegan', 'non-veg', 'keto'], meals: ['snack'] },
  { name: 'Chia Seeds', calories: 137, protein: 4, carbs: 12, fat: 9, serving: '2 tbsp', tags: ['veg', 'vegan', 'non-veg'], meals: ['breakfast', 'snack'] },
  { name: 'Cheese (Cheddar)', calories: 113, protein: 7, carbs: 0.4, fat: 9, serving: '28g', tags: ['veg', 'non-veg', 'keto'], meals: ['snack', 'lunch'] },
  { name: 'Coconut Oil', calories: 121, protein: 0, carbs: 0, fat: 14, serving: '1 tbsp', tags: ['veg', 'vegan', 'non-veg', 'keto'], meals: ['breakfast', 'lunch'] },

  // KETO specific
  { name: 'Bacon (2 strips)', calories: 90, protein: 6, carbs: 0, fat: 7, serving: '2 strips', tags: ['non-veg', 'keto'], meals: ['breakfast'] },
  { name: 'Cream Cheese', calories: 99, protein: 2, carbs: 1.6, fat: 10, serving: '28g', tags: ['veg', 'keto'], meals: ['breakfast', 'snack'] },
  { name: 'Cauliflower Rice', calories: 25, protein: 2, carbs: 5, fat: 0.3, serving: '100g', tags: ['veg', 'vegan', 'non-veg', 'keto'], meals: ['lunch', 'dinner'] },
  { name: 'Zucchini Noodles', calories: 21, protein: 1.5, carbs: 4, fat: 0.4, serving: '100g', tags: ['veg', 'vegan', 'non-veg', 'keto'], meals: ['lunch', 'dinner'] },

  // MIXED MEALS
  { name: 'Protein Smoothie Bowl', calories: 300, protein: 25, carbs: 35, fat: 8, serving: '1 bowl', tags: ['veg', 'non-veg'], meals: ['breakfast'] },
  { name: 'Mixed Green Salad', calories: 50, protein: 3, carbs: 8, fat: 1, serving: '1 large bowl', tags: ['veg', 'vegan', 'non-veg', 'keto'], meals: ['lunch', 'dinner'] },
  { name: 'Trail Mix', calories: 175, protein: 5, carbs: 15, fat: 12, serving: '35g', tags: ['veg', 'vegan', 'non-veg'], meals: ['snack'] },
  { name: 'Rice Cakes (2) with PB', calories: 170, protein: 5, carbs: 22, fat: 7, serving: '2 cakes + 1 tbsp PB', tags: ['veg', 'vegan', 'non-veg'], meals: ['snack'] },
  { name: 'Cottage Cheese', calories: 98, protein: 11, carbs: 3.4, fat: 4.3, serving: '100g', tags: ['veg', 'non-veg'], meals: ['snack', 'breakfast'] },
  { name: 'Hummus with Veggies', calories: 150, protein: 5, carbs: 15, fat: 8, serving: '60g hummus + veggies', tags: ['veg', 'vegan', 'non-veg'], meals: ['snack'] },
];

function filterByDiet(diet) {
  if (diet === 'keto') {
    return FOOD_DATABASE.filter(f => f.tags.includes('keto'));
  }
  if (diet === 'vegan') {
    return FOOD_DATABASE.filter(f => f.tags.includes('vegan'));
  }
  if (diet === 'veg' || diet === 'vegetarian') {
    return FOOD_DATABASE.filter(f => f.tags.includes('veg'));
  }
  // non-veg: everything
  return FOOD_DATABASE;
}

function filterByAllergies(foods, allergies) {
  if (!allergies || allergies.length === 0) return foods;
  const allergyLower = allergies.map(a => a.toLowerCase());
  return foods.filter(f => {
    const nameLower = f.name.toLowerCase();
    return !allergyLower.some(a => nameLower.includes(a));
  });
}

function filterByMeal(foods, mealType) {
  return foods.filter(f => f.meals.includes(mealType));
}

function pickBestFoods(foods, targetCalories, targetProtein, targetCarbs, targetFat, maxItems = 3) {
  // Greedy approach: pick foods that best fill remaining macros
  const selected = [];
  let remainCal = targetCalories;
  let remainProt = targetProtein;
  let remainCarbs = targetCarbs;
  let remainFat = targetFat;

  const shuffled = [...foods].sort(() => Math.random() - 0.5);

  for (const food of shuffled) {
    if (selected.length >= maxItems) break;
    if (food.calories > remainCal + 50) continue;
    if (food.calories < 20) continue;

    // Calculate how much of this food to include (portions)
    let portions = 1;
    if (food.calories > 0 && remainCal > 0) {
      portions = Math.min(Math.max(Math.round(remainCal / (food.calories * maxItems - selected.length)), 1), 2);
    }

    selected.push({
      ...food,
      portions,
      totalCalories: Math.round(food.calories * portions),
      totalProtein: Math.round(food.protein * portions),
      totalCarbs: Math.round(food.carbs * portions),
      totalFat: Math.round(food.fat * portions),
    });

    remainCal -= food.calories * portions;
    remainProt -= food.protein * portions;
    remainCarbs -= food.carbs * portions;
    remainFat -= food.fat * portions;
  }

  return selected;
}

function buildMeal(mealType, foods, calorieBudget, macroRatios) {
  const mealFoods = filterByMeal(foods, mealType);
  if (mealFoods.length === 0) return { type: mealType, items: [], totalCalories: 0, totalProtein: 0, totalCarbs: 0, totalFat: 0 };

  const targetProtein = Math.round((calorieBudget * macroRatios.proteinPct) / 4);
  const targetCarbs = Math.round((calorieBudget * macroRatios.carbsPct) / 4);
  const targetFat = Math.round((calorieBudget * macroRatios.fatPct) / 9);

  const items = pickBestFoods(mealFoods, calorieBudget, targetProtein, targetCarbs, targetFat);

  return {
    type: mealType,
    label: mealType.charAt(0).toUpperCase() + mealType.slice(1),
    items,
    totalCalories: items.reduce((s, i) => s + i.totalCalories, 0),
    totalProtein: items.reduce((s, i) => s + i.totalProtein, 0),
    totalCarbs: items.reduce((s, i) => s + i.totalCarbs, 0),
    totalFat: items.reduce((s, i) => s + i.totalFat, 0),
  };
}

export function generateMealPlan(calorieTarget, macros, diet, allergies) {
  const availableFoods = filterByAllergies(filterByDiet(diet), allergies);

  const macroRatios = {
    proteinPct: macros.protein.percentage / 100,
    carbsPct: macros.carbs.percentage / 100,
    fatPct: macros.fat.percentage / 100,
  };

  // Split calories across meals: Breakfast 25%, Lunch 30%, Dinner 30%, Snacks 15%
  const splits = {
    breakfast: 0.25,
    lunch: 0.30,
    dinner: 0.30,
    snack: 0.15,
  };

  const meals = Object.entries(splits).map(([mealType, pct]) => {
    const calBudget = Math.round(calorieTarget * pct);
    return buildMeal(mealType, availableFoods, calBudget, macroRatios);
  });

  const totalCalories = meals.reduce((s, m) => s + m.totalCalories, 0);
  const totalProtein = meals.reduce((s, m) => s + m.totalProtein, 0);
  const totalCarbs = meals.reduce((s, m) => s + m.totalCarbs, 0);
  const totalFat = meals.reduce((s, m) => s + m.totalFat, 0);

  return {
    meals,
    totals: { calories: totalCalories, protein: totalProtein, carbs: totalCarbs, fat: totalFat },
    targetCalories: calorieTarget,
  };
}

export function swapMealItem(mealPlan, mealType, itemIndex, diet, allergies) {
  const availableFoods = filterByAllergies(filterByDiet(diet), allergies);
  const mealFoods = filterByMeal(availableFoods, mealType);

  const meal = mealPlan.meals.find(m => m.type === mealType);
  if (!meal || !meal.items[itemIndex]) return mealPlan;

  const currentItem = meal.items[itemIndex];
  const alternatives = mealFoods.filter(f => f.name !== currentItem.name);

  if (alternatives.length === 0) return mealPlan;

  const newFood = alternatives[Math.floor(Math.random() * alternatives.length)];
  const portions = Math.max(1, Math.round(currentItem.totalCalories / newFood.calories));

  meal.items[itemIndex] = {
    ...newFood,
    portions,
    totalCalories: Math.round(newFood.calories * portions),
    totalProtein: Math.round(newFood.protein * portions),
    totalCarbs: Math.round(newFood.carbs * portions),
    totalFat: Math.round(newFood.fat * portions),
  };

  // Recalculate meal totals
  meal.totalCalories = meal.items.reduce((s, i) => s + i.totalCalories, 0);
  meal.totalProtein = meal.items.reduce((s, i) => s + i.totalProtein, 0);
  meal.totalCarbs = meal.items.reduce((s, i) => s + i.totalCarbs, 0);
  meal.totalFat = meal.items.reduce((s, i) => s + i.totalFat, 0);

  // Recalculate plan totals
  mealPlan.totals = {
    calories: mealPlan.meals.reduce((s, m) => s + m.totalCalories, 0),
    protein: mealPlan.meals.reduce((s, m) => s + m.totalProtein, 0),
    carbs: mealPlan.meals.reduce((s, m) => s + m.totalCarbs, 0),
    fat: mealPlan.meals.reduce((s, m) => s + m.totalFat, 0),
  };

  return { ...mealPlan };
}
