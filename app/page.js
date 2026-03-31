'use client';

import { useRouter } from 'next/navigation';
import { useFitness } from './context/FitnessContext';
import {
  Dumbbell, Utensils, Calculator, FileDown, ChevronRight,
  Flame, Target, TrendingUp, Heart, Zap, ArrowRight, Sparkles
} from 'lucide-react';

const FEATURES = [
  { icon: Calculator, title: 'Smart Calculations', desc: 'BMI, BMR, TDEE and calorie targets computed from your body stats and goals.', color: 'var(--accent)' },
  { icon: Dumbbell, title: 'Custom Workouts', desc: 'Weekly training splits with exercises, sets, reps and rest — adapted to your level.', color: 'var(--cyan)' },
  { icon: Utensils, title: 'Meal Plans', desc: 'Daily meal plans matching your macros, dietary preferences and allergy needs.', color: 'var(--amber)' },
  { icon: FileDown, title: 'PDF Export', desc: 'Download your complete plan as a clean, professionally formatted PDF document.', color: 'var(--rose)' },
];

const GOALS = [
  { icon: Flame, label: 'Fat Loss', color: 'var(--rose)' },
  { icon: TrendingUp, label: 'Muscle Gain', color: 'var(--emerald)' },
  { icon: Target, label: 'Body Recomp', color: 'var(--cyan)' },
  { icon: Zap, label: 'Strength', color: 'var(--amber)' },
  { icon: Heart, label: 'General Fitness', color: 'var(--accent)' },
];

export default function HomePage() {
  const router = useRouter();
  const { state } = useFitness();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
      {/* Glow orbs */}
      <div className="glow-orb violet" style={{ top: '-150px', left: '-100px' }} />
      <div className="glow-orb cyan" style={{ top: '300px', right: '-120px' }} />
      <div className="glow-orb rose" style={{ bottom: '200px', left: '30%' }} />

      {/* Header */}
      <header style={{
        position: 'relative', zIndex: 10,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '20px 24px', maxWidth: '1200px', margin: '0 auto'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Dumbbell size={18} color="#fff" />
          </div>
          <span className="heading" style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-primary)' }}>
            FitForge
          </span>
        </div>
        {state.isGenerated && (
          <button onClick={() => router.push('/results')} className="btn-secondary" style={{ fontSize: 14, padding: '8px 18px' }}>
            View My Plan <ArrowRight size={14} />
          </button>
        )}
      </header>

      {/* Hero */}
      <main className="hero-bg" style={{ position: 'relative', zIndex: 5 }}>
        <section style={{ maxWidth: 900, margin: '0 auto', padding: '80px 24px 60px', textAlign: 'center' }}>
          <div className="animate-fadeInUp">
            {/* Badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '8px 18px', borderRadius: 100,
              background: 'var(--accent-glow)', border: '1px solid rgba(139,92,246,0.25)',
              marginBottom: 28
            }}>
              <Sparkles size={14} style={{ color: 'var(--accent-light)' }} />
              <span style={{ color: 'var(--accent-light)', fontSize: 13, fontWeight: 600 }}>Smart Fitness Planner</span>
            </div>

            {/* Title */}
            <h1 className="heading" style={{ fontSize: 'clamp(40px, 7vw, 72px)', fontWeight: 900, lineHeight: 1.1, marginBottom: 24, color: 'var(--text-primary)' }}>
              Your Body.{' '}
              <span className="gradient-text-hero">Your Plan.</span>
              <br />Your Results.
            </h1>

            {/* Subtitle */}
            <p style={{ fontSize: 'clamp(16px, 2.5vw, 20px)', color: 'var(--text-secondary)', maxWidth: 600, margin: '0 auto 40px', lineHeight: 1.7 }}>
              Enter your stats, pick your goal, and get a fully personalized workout routine
              and meal plan — calculated in seconds, downloadable as PDF.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
              <button onClick={() => router.push('/planner')} className="btn-primary" style={{ fontSize: 17, padding: '16px 36px' }} id="hero-cta">
                Build My Plan <ChevronRight size={20} />
              </button>
              <button onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })} className="btn-secondary" style={{ padding: '16px 28px' }}>
                Learn More
              </button>
            </div>
          </div>

          {/* Goal pills */}
          <div className="animate-fadeInUp" style={{ marginTop: 64, animationDelay: '0.15s' }}>
            <p style={{ fontSize: 12, color: 'var(--text-faint)', marginBottom: 16, textTransform: 'uppercase', letterSpacing: 2, fontWeight: 600 }}>
              Supported Goals
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
              {GOALS.map(g => (
                <div key={g.label} className="card" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px', borderRadius: 100 }}>
                  <g.icon size={15} style={{ color: g.color }} />
                  <span style={{ color: 'var(--text-secondary)', fontSize: 13, fontWeight: 500 }}>{g.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" style={{ maxWidth: 1000, margin: '0 auto', padding: '80px 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 className="heading" style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, marginBottom: 12, color: 'var(--text-primary)' }}>
              Everything You Need
            </h2>
            <p style={{ fontSize: 17, color: 'var(--text-secondary)' }}>Smart tools for a smarter fitness journey</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {FEATURES.map((f, i) => (
              <div key={f.title} className="card card-hover card-glow animate-fadeInUp" style={{ padding: 28, animationDelay: `${i * 0.1}s` }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 14, marginBottom: 18,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: `color-mix(in srgb, ${f.color} 12%, transparent)`
                }}>
                  <f.icon size={22} style={{ color: f.color }} />
                </div>
                <h3 className="heading" style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section style={{ maxWidth: 1000, margin: '0 auto', padding: '80px 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 className="heading" style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, marginBottom: 12, color: 'var(--text-primary)' }}>
              3 Simple Steps
            </h2>
            <p style={{ fontSize: 17, color: 'var(--text-secondary)' }}>From zero to full plan in under a minute</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 20 }}>
            {[
              { step: '01', title: 'Enter Your Stats', desc: 'Age, weight, height, activity level, experience, and dietary preferences.', color: 'var(--accent)' },
              { step: '02', title: 'Pick Your Goal', desc: 'Fat loss, muscle gain, body recomp, strength, or general fitness.', color: 'var(--cyan)' },
              { step: '03', title: 'Get Your Plan', desc: 'Receive a complete workout split and daily meal plan. Export as PDF.', color: 'var(--rose)' },
            ].map((s, i) => (
              <div key={s.step} className="card animate-fadeInUp" style={{ padding: 32, textAlign: 'center', animationDelay: `${i * 0.12}s` }}>
                <div className="heading" style={{ fontSize: 56, fontWeight: 900, color: s.color, opacity: 0.2, marginBottom: 8 }}>
                  {s.step}
                </div>
                <h3 className="heading" style={{ fontSize: 20, fontWeight: 700, marginBottom: 10, color: 'var(--text-primary)' }}>{s.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section style={{ maxWidth: 700, margin: '0 auto', padding: '40px 24px 80px' }}>
          <div className="card" style={{ padding: 'clamp(32px, 5vw, 56px)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
            <div className="glow-orb violet" style={{ top: '-100px', right: '-100px', opacity: 0.6 }} />
            <h2 className="heading" style={{ fontSize: 'clamp(26px, 4vw, 36px)', fontWeight: 800, marginBottom: 16, position: 'relative', color: 'var(--text-primary)' }}>
              Ready to Transform?
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 17, marginBottom: 32, position: 'relative' }}>
              Your personalized fitness plan is just a few clicks away.
            </p>
            <button onClick={() => router.push('/planner')} className="btn-primary" style={{ fontSize: 17, padding: '16px 36px', position: 'relative' }} id="cta-bottom">
              Start Now — It's Free <ArrowRight size={20} />
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer style={{ borderTop: '1px solid var(--border-subtle)', padding: '32px 24px', textAlign: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
            <div style={{
              width: 28, height: 28, borderRadius: 8,
              background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Dumbbell size={13} color="#fff" />
            </div>
            <span className="heading" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>FitForge</span>
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-faint)' }}>© 2026 FitForge. Forge your best self.</p>
        </footer>
      </main>
    </div>
  );
}
