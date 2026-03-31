'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useFitness } from '../context/FitnessContext';
import { calculateAll } from '../lib/calculations';
import { generateWorkoutPlan } from '../lib/workoutGenerator';
import { generateMealPlan } from '../lib/mealGenerator';
import {
  User, Target, Activity, UtensilsCrossed, Dumbbell,
  ChevronLeft, ChevronRight, ArrowLeft, Zap,
  Scale, Ruler, Flame, TrendingUp, Heart, Repeat,
  Calendar, Home, Building
} from 'lucide-react';

const STEPS = [
  { label: 'Personal', icon: User },
  { label: 'Goal', icon: Target },
  { label: 'Activity', icon: Activity },
  { label: 'Diet', icon: UtensilsCrossed },
  { label: 'Equipment', icon: Dumbbell },
];

const GOALS = [
  { value: 'fat_loss', label: 'Fat Loss', desc: 'Burn fat, preserve muscle', icon: Flame, color: 'var(--rose)' },
  { value: 'muscle_gain', label: 'Muscle Gain', desc: 'Build lean muscle mass', icon: TrendingUp, color: 'var(--emerald)' },
  { value: 'body_recomp', label: 'Body Recomp', desc: 'Lose fat and gain muscle', icon: Repeat, color: 'var(--cyan)' },
  { value: 'strength', label: 'Strength', desc: 'Get stronger on key lifts', icon: Zap, color: 'var(--amber)' },
  { value: 'general_fitness', label: 'General Fitness', desc: 'Overall health & wellness', icon: Heart, color: 'var(--accent)' },
];

const ACTIVITY_LEVELS = [
  { value: 'sedentary', label: 'Sedentary', desc: 'Little or no exercise' },
  { value: 'light', label: 'Lightly Active', desc: 'Light exercise 1-3 days/week' },
  { value: 'moderate', label: 'Moderately Active', desc: 'Moderate exercise 3-5 days/week' },
  { value: 'active', label: 'Very Active', desc: 'Hard exercise 6-7 days/week' },
  { value: 'veryActive', label: 'Extra Active', desc: 'Very hard exercise + physical job' },
];

const EXPERIENCE_LEVELS = [
  { value: 'beginner', label: 'Beginner', desc: '0-1 years' },
  { value: 'intermediate', label: 'Intermediate', desc: '1-3 years' },
  { value: 'advanced', label: 'Advanced', desc: '3+ years' },
];

const DIETS = [
  { value: 'non-veg', label: 'Non-Vegetarian', desc: 'All food groups included' },
  { value: 'veg', label: 'Vegetarian', desc: 'No meat or fish' },
  { value: 'vegan', label: 'Vegan', desc: 'No animal products' },
  { value: 'keto', label: 'Keto', desc: 'High fat, very low carb' },
];

const EQUIPMENT_OPTIONS = [
  { value: 'gym', label: 'Full Gym', desc: 'Barbells, machines, cables', icon: Building },
  { value: 'home', label: 'Home Gym', desc: 'Dumbbells, bands, pull-up bar', icon: Home },
  { value: 'none', label: 'No Equipment', desc: 'Bodyweight exercises only', icon: User },
];

function StepIndicator({ currentStep }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, marginBottom: 40, padding: '0 16px' }}>
      {STEPS.map((step, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className={`step-dot ${i === currentStep ? 'active' : i < currentStep ? 'completed' : ''}`} />
            <span style={{
              fontSize: 11, marginTop: 8, fontWeight: 500,
              color: i === currentStep ? 'var(--accent-light)' : i < currentStep ? 'var(--accent-dark)' : 'var(--text-faint)'
            }}>
              {step.label}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div className={`step-line ${i < currentStep ? 'completed' : ''}`} style={{ margin: '0 6px', width: 'clamp(20px, 6vw, 56px)', marginBottom: 20 }} />
          )}
        </div>
      ))}
    </div>
  );
}

function ChoiceCard({ selected, onClick, children }) {
  return (
    <button type="button" onClick={onClick} className={`choice-card ${selected ? 'selected' : ''}`} style={{ width: '100%', display: 'block' }}>
      {children}
    </button>
  );
}

function Label({ children }) {
  return <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 6 }}>{children}</label>;
}

function PersonalInfoStep({ profile, onChange }) {
  return (
    <div className="animate-fadeInUp">
      <h2 className="heading" style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Tell us about yourself</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: 32, fontSize: 15 }}>We'll use this to calculate your body metrics.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
        <div>
          <Label>Age</Label>
          <input type="number" className="input-field" placeholder="e.g. 25" value={profile.age}
            onChange={e => onChange({ age: e.target.value })} min={10} max={100} id="input-age" />
        </div>
        <div>
          <Label>Gender</Label>
          <select className="select-field" value={profile.gender} onChange={e => onChange({ gender: e.target.value })} id="select-gender">
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
        <div>
          <Label><span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Ruler size={13} /> Height (cm)</span></Label>
          <input type="number" className="input-field" placeholder="e.g. 175" value={profile.height}
            onChange={e => onChange({ height: e.target.value })} min={100} max={250} id="input-height" />
        </div>
        <div>
          <Label><span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Scale size={13} /> Weight (kg)</span></Label>
          <input type="number" className="input-field" placeholder="e.g. 75" value={profile.weight}
            onChange={e => onChange({ weight: e.target.value })} min={30} max={300} id="input-weight" />
        </div>
      </div>
      <div style={{ marginTop: 20 }}>
        <Label>Body Fat % (optional)</Label>
        <input type="number" className="input-field" placeholder="e.g. 20" value={profile.bodyFat}
          onChange={e => onChange({ bodyFat: e.target.value })} min={3} max={60} id="input-bodyfat" style={{ maxWidth: 240 }} />
      </div>
    </div>
  );
}

function GoalStep({ profile, onChange }) {
  return (
    <div className="animate-fadeInUp">
      <h2 className="heading" style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>What's your goal?</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: 32, fontSize: 15 }}>This determines your calorie target and training approach.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 32 }}>
        {GOALS.map(g => (
          <ChoiceCard key={g.value} selected={profile.goal === g.value} onClick={() => onChange({ goal: g.value })}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: profile.goal === g.value ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.04)' }}>
                <g.icon size={20} style={{ color: g.color }} />
              </div>
              <span className="choice-label" style={{ fontWeight: 600, fontSize: 15 }}>{g.label}</span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginLeft: 52 }}>{g.desc}</p>
          </ChoiceCard>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
        <div>
          <Label>Target Weight (kg) — optional</Label>
          <input type="number" className="input-field" placeholder="e.g. 70" value={profile.targetWeight}
            onChange={e => onChange({ targetWeight: e.target.value })} id="input-target-weight" />
        </div>
        <div>
          <Label>Timeframe</Label>
          <select className="select-field" value={profile.timeframeWeeks} onChange={e => onChange({ timeframeWeeks: parseInt(e.target.value) })} id="select-timeframe">
            {[4, 8, 12, 16, 20, 24, 36, 52].map(w => (
              <option key={w} value={w}>{w} weeks ({Math.round(w / 4.33)} months)</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

function ActivityStep({ profile, onChange }) {
  return (
    <div className="animate-fadeInUp">
      <h2 className="heading" style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Activity & Experience</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: 32, fontSize: 15 }}>Helps us calibrate your energy needs and workout complexity.</p>
      <div style={{ marginBottom: 32 }}>
        <h3 className="heading" style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Activity Level</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 10 }}>
          {ACTIVITY_LEVELS.map(a => (
            <ChoiceCard key={a.value} selected={profile.activityLevel === a.value} onClick={() => onChange({ activityLevel: a.value })}>
              <span className="choice-label" style={{ fontWeight: 600, fontSize: 14, display: 'block' }}>{a.label}</span>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{a.desc}</p>
            </ChoiceCard>
          ))}
        </div>
      </div>
      <div style={{ marginBottom: 32 }}>
        <h3 className="heading" style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Fitness Experience</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {EXPERIENCE_LEVELS.map(e => (
            <ChoiceCard key={e.value} selected={profile.experience === e.value} onClick={() => onChange({ experience: e.value })}>
              <span className="choice-label" style={{ fontWeight: 600, fontSize: 14, display: 'block' }}>{e.label}</span>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{e.desc}</p>
            </ChoiceCard>
          ))}
        </div>
      </div>
      <div>
        <h3 className="heading" style={{ fontSize: 16, fontWeight: 700, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Calendar size={16} /> Workout Days per Week
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {[2, 3, 4, 5, 6].map(d => (
            <button key={d} type="button" onClick={() => onChange({ workoutDays: d })} style={{
              width: 52, height: 52, borderRadius: 14, fontSize: 18, fontWeight: 700,
              border: 'none', cursor: 'pointer', transition: 'all 0.25s',
              background: profile.workoutDays === d ? 'linear-gradient(135deg, var(--accent), var(--accent-dark))' : 'var(--bg-input)',
              color: profile.workoutDays === d ? '#fff' : 'var(--text-muted)',
              boxShadow: profile.workoutDays === d ? '0 4px 16px rgba(139,92,246,0.3)' : 'none'
            }}>{d}</button>
          ))}
          <span style={{ fontSize: 13, color: 'var(--text-faint)', marginLeft: 4 }}>days</span>
        </div>
      </div>
    </div>
  );
}

function DietStep({ profile, onChange }) {
  return (
    <div className="animate-fadeInUp">
      <h2 className="heading" style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Dietary Preferences</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: 32, fontSize: 15 }}>We'll build your meal plan around these choices.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginBottom: 32 }}>
        {DIETS.map(d => (
          <ChoiceCard key={d.value} selected={profile.diet === d.value} onClick={() => onChange({ diet: d.value })}>
            <span className="choice-label" style={{ fontWeight: 700, fontSize: 16, display: 'block' }}>{d.label}</span>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>{d.desc}</p>
          </ChoiceCard>
        ))}
      </div>
      <div>
        <Label>Allergies / Intolerances (optional)</Label>
        <input type="text" className="input-field" placeholder="e.g. nuts, dairy, gluten (comma separated)"
          value={profile.allergies} onChange={e => onChange({ allergies: e.target.value })} id="input-allergies" />
        <p style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 8 }}>We'll exclude foods matching these keywords.</p>
      </div>
    </div>
  );
}

function EquipmentStep({ profile, onChange }) {
  return (
    <div className="animate-fadeInUp">
      <h2 className="heading" style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Equipment Access</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: 32, fontSize: 15 }}>Determines which exercises we include.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {EQUIPMENT_OPTIONS.map(e => (
          <ChoiceCard key={e.value} selected={profile.equipment === e.value} onClick={() => onChange({ equipment: e.value })}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '16px 0' }}>
              <div style={{ width: 56, height: 56, borderRadius: 16, marginBottom: 14,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: profile.equipment === e.value ? 'var(--accent-glow)' : 'rgba(255,255,255,0.04)' }}>
                <e.icon size={26} style={{ color: profile.equipment === e.value ? 'var(--accent-light)' : 'var(--text-muted)' }} />
              </div>
              <span className="choice-label" style={{ fontWeight: 700, fontSize: 16 }}>{e.label}</span>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{e.desc}</p>
            </div>
          </ChoiceCard>
        ))}
      </div>
    </div>
  );
}

function LoadingOverlay() {
  return (
    <div className="animate-fadeIn" style={{
      position: 'fixed', inset: 0, zIndex: 50,
      background: 'rgba(9,9,11,0.92)', backdropFilter: 'blur(8px)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
    }}>
      <div style={{ position: 'relative', marginBottom: 32 }}>
        <div className="loading-ring" />
        <div className="loading-spinner" />
      </div>
      <h3 className="heading" style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Forging Your Plan</h3>
      <p style={{ color: 'var(--text-muted)' }}>Calculating stats, building workouts, preparing meals...</p>
    </div>
  );
}

export default function PlannerPage() {
  const router = useRouter();
  const { state, dispatch } = useFitness();
  const { profile, currentStep, isLoading } = state;
  const [errors, setErrors] = useState({});

  const updateProfile = useCallback((updates) => {
    dispatch({ type: 'UPDATE_PROFILE', payload: updates });
    setErrors(prev => { const n = { ...prev }; Object.keys(updates).forEach(k => delete n[k]); return n; });
  }, [dispatch]);

  const validateStep = () => {
    const e = {};
    if (currentStep === 0) {
      if (!profile.age || profile.age < 10 || profile.age > 100) e.age = 'Enter a valid age (10-100)';
      if (!profile.height || profile.height < 100 || profile.height > 250) e.height = 'Enter a valid height in cm';
      if (!profile.weight || profile.weight < 30 || profile.weight > 300) e.weight = 'Enter a valid weight in kg';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => { if (validateStep()) dispatch({ type: 'NEXT_STEP' }); };
  const handlePrev = () => dispatch({ type: 'PREV_STEP' });

  const handleGenerate = async () => {
    if (!validateStep()) return;
    dispatch({ type: 'SET_LOADING', payload: true });
    await new Promise(r => setTimeout(r, 1500));
    const np = { ...profile, age: parseInt(profile.age), height: parseFloat(profile.height), weight: parseFloat(profile.weight),
      targetWeight: profile.targetWeight ? parseFloat(profile.targetWeight) : null, bodyFat: profile.bodyFat ? parseFloat(profile.bodyFat) : null };
    const results = calculateAll(np);
    const workoutPlan = generateWorkoutPlan(np);
    const allergies = profile.allergies ? profile.allergies.split(',').map(a => a.trim()).filter(Boolean) : [];
    const mealPlan = generateMealPlan(results.calorieTarget.calories, results.macros, profile.diet, allergies);
    dispatch({ type: 'SET_RESULTS', payload: { results, workoutPlan, mealPlan } });
    router.push('/results');
  };

  const steps = [
    <PersonalInfoStep key={0} profile={profile} onChange={updateProfile} />,
    <GoalStep key={1} profile={profile} onChange={updateProfile} />,
    <ActivityStep key={2} profile={profile} onChange={updateProfile} />,
    <DietStep key={3} profile={profile} onChange={updateProfile} />,
    <EquipmentStep key={4} profile={profile} onChange={updateProfile} />,
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', position: 'relative' }}>
      {isLoading && <LoadingOverlay />}
      <div className="glow-orb violet" style={{ top: '-120px', right: '10%' }} />
      <div className="glow-orb cyan" style={{ bottom: 0, left: '5%' }} />

      <header style={{ position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', gap: 16, padding: '20px 24px', maxWidth: 800, margin: '0 auto' }}>
        <button onClick={() => router.push('/')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, padding: 0 }}>
          <ArrowLeft size={18} /> Home
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Dumbbell size={15} color="#fff" />
          </div>
          <span className="heading" style={{ fontSize: 18, fontWeight: 800 }}>FitForge</span>
        </div>
      </header>

      <main style={{ position: 'relative', zIndex: 10, maxWidth: 700, margin: '0 auto', padding: '20px 24px 60px' }}>
        <StepIndicator currentStep={currentStep} />

        {Object.keys(errors).length > 0 && (
          <div className="animate-fadeIn" style={{ marginBottom: 24, padding: 16, borderRadius: 'var(--radius-md)', background: 'var(--rose-glow)', border: '1px solid rgba(244,63,94,0.2)' }}>
            {Object.values(errors).map((err, i) => (
              <p key={i} style={{ color: 'var(--rose)', fontSize: 14, display: 'flex', alignItems: 'center', gap: 8 }}>⚠ {err}</p>
            ))}
          </div>
        )}

        <div className="card" style={{ padding: 'clamp(24px, 4vw, 40px)', marginBottom: 28 }}>
          {steps[currentStep]}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={handlePrev} className="btn-secondary" style={{ opacity: currentStep === 0 ? 0.3 : 1, pointerEvents: currentStep === 0 ? 'none' : 'auto' }}>
            <ChevronLeft size={18} /> Back
          </button>
          {currentStep < 4 ? (
            <button onClick={handleNext} className="btn-primary">Next <ChevronRight size={18} /></button>
          ) : (
            <button onClick={handleGenerate} className="btn-primary" style={{ fontSize: 16, padding: '14px 32px' }}>Generate My Plan <Zap size={18} /></button>
          )}
        </div>
      </main>
    </div>
  );
}
