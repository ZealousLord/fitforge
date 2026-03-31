'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useFitness } from '../context/FitnessContext';
import { swapMealItem } from '../lib/mealGenerator';
import {
  Dumbbell, ArrowLeft, FileDown, RefreshCw, RotateCcw,
  Activity, Flame, Droplets, Wheat, Beef,
  ChevronDown, ChevronUp, Shuffle, Clock,
  TrendingUp, TrendingDown, Minus, AlertCircle
} from 'lucide-react';
import {
  PieChart, Pie, Cell, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts';

const MACRO_COLORS = { protein: '#8B5CF6', carbs: '#06B6D4', fat: '#F59E0B' };

function StatCard({ label, value, unit, subtitle, colorClass, icon: Icon }) {
  return (
    <div className={`card stat-card ${colorClass} animate-scaleIn`} style={{ padding: 20 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>{label}</span>
        {Icon && <Icon size={16} style={{ color: 'var(--text-faint)' }} />}
      </div>
      <div className="heading" style={{ fontSize: 32, fontWeight: 900, color: 'var(--text-primary)', marginBottom: 4 }}>
        {value} <span style={{ fontSize: 16, fontWeight: 400, color: 'var(--text-muted)' }}>{unit}</span>
      </div>
      {subtitle && <p style={{ fontSize: 12, color: 'var(--text-faint)' }}>{subtitle}</p>}
    </div>
  );
}

function MacroDonut({ macros }) {
  const data = [
    { name: 'Protein', value: macros.protein.percentage, grams: macros.protein.grams },
    { name: 'Carbs', value: macros.carbs.percentage, grams: macros.carbs.grams },
    { name: 'Fat', value: macros.fat.percentage, grams: macros.fat.grams },
  ];
  const colors = [MACRO_COLORS.protein, MACRO_COLORS.carbs, MACRO_COLORS.fat];

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 32 }}>
      <div style={{ width: 180, height: 180 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={52} outerRadius={76} paddingAngle={4} dataKey="value" strokeWidth={0}>
              {data.map((_, i) => <Cell key={i} fill={colors[i]} />)}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {data.map((d, i) => (
          <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: colors[i], flexShrink: 0 }} />
            <span style={{ color: 'var(--text-muted)', fontSize: 13, width: 56 }}>{d.name}</span>
            <span style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: 15 }}>{d.grams}g</span>
            <span style={{ color: 'var(--text-faint)', fontSize: 13 }}>({d.value}%)</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MacroBar({ macros }) {
  const data = [
    { name: 'Protein', grams: macros.protein.grams },
    { name: 'Carbs', grams: macros.carbs.grams },
    { name: 'Fat', grams: macros.fat.grams },
  ];
  return (
    <div style={{ height: 200 }}>
      <ResponsiveContainer>
        <BarChart data={data} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis dataKey="name" tick={{ fill: '#71717A', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#71717A', fontSize: 12 }} axisLine={false} tickLine={false} unit="g" />
          <Tooltip contentStyle={{ background: '#1C1C21', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#F4F4F5', fontSize: 13 }}
            formatter={(v) => [`${v}g`]} />
          <Bar dataKey="grams" radius={[6, 6, 0, 0]}>
            {data.map((_, i) => <Cell key={i} fill={Object.values(MACRO_COLORS)[i]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function WorkoutSection({ workoutPlan }) {
  const [expanded, setExpanded] = useState(0);
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--cyan-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Dumbbell size={20} style={{ color: 'var(--cyan)' }} />
        </div>
        <div>
          <h2 className="heading" style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' }}>Workout Plan</h2>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{workoutPlan.splitName} • {workoutPlan.daysPerWeek} days/week</p>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {workoutPlan.days.map((day, idx) => (
          <div key={idx} className="card animate-fadeInUp" style={{ overflow: 'hidden', animationDelay: `${idx * 0.06}s` }}>
            <button onClick={() => setExpanded(expanded === idx ? -1 : idx)} style={{
              width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '14px 18px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--accent-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-light)', fontSize: 13, fontWeight: 700 }}>
                  {idx + 1}
                </div>
                <span style={{ fontWeight: 600, fontSize: 15 }}>{day.name}</span>
                <span style={{ fontSize: 13, color: 'var(--text-faint)' }}>{day.exercises.length} exercises</span>
              </div>
              {expanded === idx ? <ChevronUp size={16} style={{ color: 'var(--text-muted)' }} /> : <ChevronDown size={16} style={{ color: 'var(--text-muted)' }} />}
            </button>
            {expanded === idx && (
              <div className="animate-fadeIn" style={{ padding: '0 18px 16px' }}>
                <div className="exercise-row" style={{ fontSize: 11, color: 'var(--text-faint)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, borderBottom: '1px solid var(--border-subtle)' }}>
                  <span>Exercise</span><span>Sets</span><span>Reps</span><span>Rest</span>
                </div>
                {day.exercises.map((ex, i) => (
                  <div key={i} className="exercise-row">
                    <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{ex.name}</span>
                    <span style={{ color: 'var(--accent-light)', fontWeight: 600 }}>{ex.sets}</span>
                    <span style={{ color: 'var(--text-secondary)' }}>{ex.reps}</span>
                    <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4, fontSize: 13 }}>
                      <Clock size={11} /> {ex.rest}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function MealSection({ mealPlan, onSwap }) {
  const icons = { breakfast: '🌅', lunch: '☀️', dinner: '🌙', snack: '🍎' };
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--amber-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Flame size={20} style={{ color: 'var(--amber)' }} />
        </div>
        <div>
          <h2 className="heading" style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' }}>Daily Meal Plan</h2>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Target: {mealPlan.targetCalories} kcal • Actual: {mealPlan.totals.calories} kcal</p>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {mealPlan.meals.map(meal => (
          <div key={meal.type} className="card animate-fadeInUp" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 20 }}>{icons[meal.type]}</span>
                <h3 className="heading" style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)' }}>{meal.label}</h3>
              </div>
              <span style={{ fontSize: 13, fontWeight: 600, padding: '4px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)' }}>
                {meal.totalCalories} kcal
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {meal.items.map((item, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8,
                  padding: '10px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.02)',
                  transition: 'background 0.2s'
                }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 500, fontSize: 14, color: 'var(--text-primary)' }}>
                      {item.name} {item.portions > 1 && <span style={{ color: 'var(--accent-light)', fontSize: 12 }}>(x{item.portions})</span>}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 3 }}>
                      {item.serving} •{' '}
                      <span style={{ color: MACRO_COLORS.protein }}>P:{item.totalProtein}g</span>{' '}
                      <span style={{ color: MACRO_COLORS.carbs }}>C:{item.totalCarbs}g</span>{' '}
                      <span style={{ color: MACRO_COLORS.fat }}>F:{item.totalFat}g</span>
                    </div>
                  </div>
                  <button onClick={() => onSwap(meal.type, i)} className="swap-btn">
                    <Shuffle size={11} /> Swap
                  </button>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border-subtle)', display: 'flex', gap: 16, fontSize: 12 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: MACRO_COLORS.protein }}><Beef size={11} /> {meal.totalProtein}g</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: MACRO_COLORS.carbs }}><Wheat size={11} /> {meal.totalCarbs}g</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: MACRO_COLORS.fat }}><Droplets size={11} /> {meal.totalFat}g</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ResultsPage() {
  const router = useRouter();
  const { state, dispatch } = useFitness();
  const { profile, results, workoutPlan, mealPlan, isGenerated } = state;
  const [pdfLoading, setPdfLoading] = useState(false);

  useEffect(() => { if (!isGenerated) router.push('/planner'); }, [isGenerated, router]);
  if (!isGenerated || !results) return null;

  const handleSwap = (mealType, idx) => {
    const allergies = profile.allergies ? profile.allergies.split(',').map(a => a.trim()).filter(Boolean) : [];
    dispatch({ type: 'UPDATE_MEAL_PLAN', payload: swapMealItem({ ...mealPlan }, mealType, idx, profile.diet, allergies) });
  };

  const handlePDF = async () => {
    setPdfLoading(true);
    try {
      const { generatePDF } = await import('../lib/pdfExport');
      generatePDF({ ...profile, age: parseInt(profile.age), height: parseFloat(profile.height), weight: parseFloat(profile.weight) }, results, workoutPlan, mealPlan);
    } catch (e) { console.error(e); }
    setPdfLoading(false);
  };

  const { bmi, bmr, tdee, calorieTarget, macros } = results;
  const calIcon = calorieTarget.isDeficit ? TrendingDown : calorieTarget.isSurplus ? TrendingUp : Minus;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', position: 'relative' }}>
      <div className="glow-orb violet" style={{ top: '-80px', left: '15%' }} />
      <div className="glow-orb cyan" style={{ top: '400px', right: '-80px' }} />

      {/* Sticky header */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 30,
        background: 'rgba(9,9,11,0.85)', backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-subtle)'
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button onClick={() => router.push('/')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 0 }}>
              <ArrowLeft size={20} />
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Dumbbell size={14} color="#fff" />
              </div>
              <span className="heading" style={{ fontSize: 17, fontWeight: 800, color: 'var(--text-primary)' }}>FitForge</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={() => { dispatch({ type: 'RESET' }); router.push('/planner'); }} className="btn-secondary" style={{ fontSize: 13, padding: '8px 16px' }}>
              <RotateCcw size={13} /> New Plan
            </button>
            <button onClick={handlePDF} disabled={pdfLoading} className="btn-cyan" style={{ fontSize: 13, padding: '8px 16px' }}>
              {pdfLoading ? <RefreshCw size={13} className="animate-spin" /> : <FileDown size={13} />} Export PDF
            </button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px 60px', position: 'relative', zIndex: 10 }}>
        {/* Title */}
        <div className="animate-fadeInUp" style={{ marginBottom: 32 }}>
          <h1 className="heading" style={{ fontSize: 'clamp(26px, 4vw, 36px)', fontWeight: 800, marginBottom: 6, color: 'var(--text-primary)' }}>Your Fitness Plan</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 15 }}>
            {profile.gender === 'male' ? 'Male' : 'Female'}, {profile.age} yrs, {profile.weight}kg, {profile.height}cm
          </p>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, marginBottom: 28 }}>
          <StatCard label="BMI" value={bmi.value} subtitle={bmi.category} colorClass={bmi.value < 25 ? 'emerald' : bmi.value < 30 ? 'amber' : 'rose'} icon={Activity} />
          <StatCard label="BMR" value={bmr} unit="kcal" subtitle="Basal Metabolic Rate" colorClass="cyan" icon={Flame} />
          <StatCard label="TDEE" value={tdee} unit="kcal" subtitle="Total Daily Expenditure" colorClass="violet" icon={Activity} />
          <StatCard label="Daily Target" value={calorieTarget.calories} unit="kcal"
            subtitle={`${calorieTarget.isDeficit ? 'Deficit' : calorieTarget.isSurplus ? 'Surplus' : 'Maintenance'}: ${calorieTarget.adjustment > 0 ? '+' : ''}${calorieTarget.adjustment}`}
            colorClass="emerald" icon={calIcon} />
        </div>

        {/* Macros */}
        <div className="card animate-fadeInUp" style={{ padding: 'clamp(20px, 3vw, 32px)', marginBottom: 28, animationDelay: '0.1s' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--accent-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Activity size={20} style={{ color: 'var(--accent-light)' }} />
            </div>
            <div>
              <h2 className="heading" style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' }}>Macro Breakdown</h2>
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{calorieTarget.calories} kcal split across protein, carbs & fat</p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32 }}>
            <MacroDonut macros={macros} />
            <MacroBar macros={macros} />
          </div>
        </div>

        {/* Workout + Meals */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 28, marginBottom: 40 }}>
          <WorkoutSection workoutPlan={workoutPlan} />
          <MealSection mealPlan={mealPlan} onSwap={handleSwap} />
        </div>

        {/* Disclaimer */}
        <div className="card animate-fadeIn" style={{ padding: 20, display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <AlertCircle size={18} style={{ color: 'var(--amber)', flexShrink: 0, marginTop: 2 }} />
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            <strong style={{ color: 'var(--text-secondary)' }}>Disclaimer:</strong> This plan is generated algorithmically for informational purposes.
            Consult a healthcare professional before starting any new fitness or nutrition program.
          </p>
        </div>

        <footer style={{ textAlign: 'center', padding: '32px 0 12px', borderTop: '1px solid var(--border-subtle)', marginTop: 40 }}>
          <p style={{ fontSize: 13, color: 'var(--text-faint)' }}>© 2026 FitForge. Forge your best self.</p>
        </footer>
      </main>
    </div>
  );
}
