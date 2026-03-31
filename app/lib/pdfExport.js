// FitForge PDF Export
// Generates a clean, branded PDF of the user's fitness plan

import jsPDF from 'jspdf';

const COLORS = {
  bg: [13, 15, 20],
  cardBg: [22, 27, 34],
  accent: [0, 255, 135],
  text: [255, 255, 255],
  textMuted: [156, 163, 175],
  orange: [255, 140, 50],
};

function addHeader(doc, y) {
  doc.setFillColor(...COLORS.bg);
  doc.rect(0, 0, 210, 297, 'F');

  doc.setFontSize(28);
  doc.setTextColor(...COLORS.accent);
  doc.text('FitForge', 20, y);

  doc.setFontSize(10);
  doc.setTextColor(...COLORS.textMuted);
  doc.text('Your Personalized Fitness Plan', 20, y + 8);

  doc.setDrawColor(...COLORS.accent);
  doc.setLineWidth(0.5);
  doc.line(20, y + 12, 190, y + 12);

  return y + 20;
}

function addSectionTitle(doc, title, y) {
  if (y > 260) {
    doc.addPage();
    doc.setFillColor(...COLORS.bg);
    doc.rect(0, 0, 210, 297, 'F');
    y = 20;
  }

  doc.setFontSize(16);
  doc.setTextColor(...COLORS.accent);
  doc.text(title, 20, y);
  doc.setDrawColor(...COLORS.accent);
  doc.setLineWidth(0.3);
  doc.line(20, y + 2, 190, y + 2);
  return y + 10;
}

function addText(doc, text, y, x = 20, size = 10, color = COLORS.text) {
  if (y > 275) {
    doc.addPage();
    doc.setFillColor(...COLORS.bg);
    doc.rect(0, 0, 210, 297, 'F');
    y = 20;
  }
  doc.setFontSize(size);
  doc.setTextColor(...color);
  doc.text(text, x, y);
  return y + size * 0.5 + 2;
}

function addKeyValue(doc, key, value, y) {
  if (y > 275) {
    doc.addPage();
    doc.setFillColor(...COLORS.bg);
    doc.rect(0, 0, 210, 297, 'F');
    y = 20;
  }
  doc.setFontSize(10);
  doc.setTextColor(...COLORS.textMuted);
  doc.text(key + ':', 25, y);
  doc.setTextColor(...COLORS.text);
  doc.text(String(value), 80, y);
  return y + 6;
}

export function generatePDF(profile, results, workoutPlan, mealPlan) {
  const doc = new jsPDF();
  let y = 25;

  // Header
  y = addHeader(doc, y);

  // Profile Summary
  y = addSectionTitle(doc, 'Profile Summary', y);
  y = addKeyValue(doc, 'Age', `${profile.age} years`, y);
  y = addKeyValue(doc, 'Gender', profile.gender.charAt(0).toUpperCase() + profile.gender.slice(1), y);
  y = addKeyValue(doc, 'Height', `${profile.height} cm`, y);
  y = addKeyValue(doc, 'Weight', `${profile.weight} kg`, y);
  y = addKeyValue(doc, 'Activity Level', profile.activityLevel, y);
  y = addKeyValue(doc, 'Experience', profile.experience, y);
  y = addKeyValue(doc, 'Equipment', profile.equipment, y);
  y += 5;

  // Goals
  y = addSectionTitle(doc, 'Goals', y);
  const goalLabels = {
    fat_loss: 'Fat Loss', muscle_gain: 'Muscle Gain', body_recomp: 'Body Recomposition',
    strength: 'Strength Improvement', general_fitness: 'General Fitness'
  };
  y = addKeyValue(doc, 'Goal', goalLabels[profile.goal] || profile.goal, y);
  if (profile.targetWeight) y = addKeyValue(doc, 'Target Weight', `${profile.targetWeight} kg`, y);
  if (profile.timeframeWeeks) y = addKeyValue(doc, 'Timeframe', `${profile.timeframeWeeks} weeks`, y);
  y += 5;

  // Stats
  y = addSectionTitle(doc, 'Calculated Stats', y);
  y = addKeyValue(doc, 'BMI', `${results.bmi.value} (${results.bmi.category})`, y);
  y = addKeyValue(doc, 'BMR', `${results.bmr} kcal/day`, y);
  y = addKeyValue(doc, 'TDEE', `${results.tdee} kcal/day`, y);
  y = addKeyValue(doc, 'Daily Calories', `${results.calorieTarget.calories} kcal/day`, y);
  y += 3;
  y = addKeyValue(doc, 'Protein', `${results.macros.protein.grams}g (${results.macros.protein.percentage}%)`, y);
  y = addKeyValue(doc, 'Carbs', `${results.macros.carbs.grams}g (${results.macros.carbs.percentage}%)`, y);
  y = addKeyValue(doc, 'Fat', `${results.macros.fat.grams}g (${results.macros.fat.percentage}%)`, y);
  y += 5;

  // Workout Plan
  y = addSectionTitle(doc, `Workout Plan — ${workoutPlan.splitName}`, y);

  workoutPlan.days.forEach((day, idx) => {
    if (y > 250) {
      doc.addPage();
      doc.setFillColor(...COLORS.bg);
      doc.rect(0, 0, 210, 297, 'F');
      y = 20;
    }

    y = addText(doc, `Day ${idx + 1}: ${day.name}`, y, 25, 11, COLORS.orange);
    y += 1;

    // Table header
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.accent);
    doc.text('Exercise', 30, y);
    doc.text('Sets', 110, y);
    doc.text('Reps', 130, y);
    doc.text('Rest', 155, y);
    y += 5;

    day.exercises.forEach(ex => {
      if (y > 280) {
        doc.addPage();
        doc.setFillColor(...COLORS.bg);
        doc.rect(0, 0, 210, 297, 'F');
        y = 20;
      }
      doc.setFontSize(8);
      doc.setTextColor(...COLORS.text);
      doc.text(ex.name, 30, y);
      doc.text(String(ex.sets), 110, y);
      doc.text(ex.reps, 130, y);
      doc.text(ex.rest, 155, y);
      y += 4.5;
    });

    y += 4;
  });

  // Meal Plan
  doc.addPage();
  doc.setFillColor(...COLORS.bg);
  doc.rect(0, 0, 210, 297, 'F');
  y = 20;

  y = addSectionTitle(doc, 'Daily Meal Plan', y);

  mealPlan.meals.forEach(meal => {
    if (y > 250) {
      doc.addPage();
      doc.setFillColor(...COLORS.bg);
      doc.rect(0, 0, 210, 297, 'F');
      y = 20;
    }

    y = addText(doc, `${meal.label} (${meal.totalCalories} kcal)`, y, 25, 11, COLORS.orange);
    y += 1;

    meal.items.forEach(item => {
      if (y > 280) {
        doc.addPage();
        doc.setFillColor(...COLORS.bg);
        doc.rect(0, 0, 210, 297, 'F');
        y = 20;
      }
      doc.setFontSize(9);
      doc.setTextColor(...COLORS.text);
      const portionText = item.portions > 1 ? ` (x${item.portions})` : '';
      doc.text(`• ${item.name}${portionText} — ${item.serving}`, 30, y);
      doc.setTextColor(...COLORS.textMuted);
      doc.text(`${item.totalCalories}cal | P:${item.totalProtein}g C:${item.totalCarbs}g F:${item.totalFat}g`, 130, y);
      y += 5;
    });

    y += 4;
  });

  // Totals
  y += 5;
  y = addText(doc, `Daily Totals: ${mealPlan.totals.calories} kcal | Protein: ${mealPlan.totals.protein}g | Carbs: ${mealPlan.totals.carbs}g | Fat: ${mealPlan.totals.fat}g`, y, 25, 9, COLORS.accent);

  // Footer
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(7);
    doc.setTextColor(...COLORS.textMuted);
    doc.text(`FitForge — Generated ${new Date().toLocaleDateString()} — Page ${i}/${pageCount}`, 20, 290);
  }

  doc.save('FitForge-Plan.pdf');
}
