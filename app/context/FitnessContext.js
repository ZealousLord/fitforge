'use client';

import { createContext, useContext, useReducer, useEffect } from 'react';

const FitnessContext = createContext(null);

const initialState = {
  // Form data
  profile: {
    age: '',
    gender: 'male',
    height: '',
    weight: '',
    bodyFat: '',
    activityLevel: 'moderate',
    experience: 'beginner',
    diet: 'non-veg',
    allergies: '',
    workoutDays: 4,
    equipment: 'gym',
    goal: 'muscle_gain',
    targetWeight: '',
    timeframeWeeks: 12,
  },
  // Current form step (0-4)
  currentStep: 0,
  // Results
  results: null,
  workoutPlan: null,
  mealPlan: null,
  // UI state
  isLoading: false,
  isGenerated: false,
};

function fitnessReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_PROFILE':
      return { ...state, profile: { ...state.profile, ...action.payload } };
    case 'SET_STEP':
      return { ...state, currentStep: action.payload };
    case 'NEXT_STEP':
      return { ...state, currentStep: Math.min(state.currentStep + 1, 4) };
    case 'PREV_STEP':
      return { ...state, currentStep: Math.max(state.currentStep - 1, 0) };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_RESULTS':
      return {
        ...state,
        results: action.payload.results,
        workoutPlan: action.payload.workoutPlan,
        mealPlan: action.payload.mealPlan,
        isGenerated: true,
        isLoading: false,
      };
    case 'UPDATE_MEAL_PLAN':
      return { ...state, mealPlan: action.payload };
    case 'RESET':
      return { ...initialState };
    case 'LOAD_STATE':
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

export function FitnessProvider({ children }) {
  const [state, dispatch] = useReducer(fitnessReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('fitforge_state');
      if (saved) {
        const parsed = JSON.parse(saved);
        dispatch({ type: 'LOAD_STATE', payload: parsed });
      }
    } catch (e) {
      console.warn('Failed to load saved state');
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem('fitforge_state', JSON.stringify({
        profile: state.profile,
        results: state.results,
        workoutPlan: state.workoutPlan,
        mealPlan: state.mealPlan,
        isGenerated: state.isGenerated,
      }));
    } catch (e) {
      console.warn('Failed to save state');
    }
  }, [state.profile, state.results, state.workoutPlan, state.mealPlan, state.isGenerated]);

  return (
    <FitnessContext.Provider value={{ state, dispatch }}>
      {children}
    </FitnessContext.Provider>
  );
}

export function useFitness() {
  const context = useContext(FitnessContext);
  if (!context) throw new Error('useFitness must be used within FitnessProvider');
  return context;
}
