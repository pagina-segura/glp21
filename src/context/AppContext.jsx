import { createContext, useContext, useEffect, useState } from "react";
import { computeMetrics } from "../lib/metrics";

const STORAGE_KEY = "glp21_state_v1";

const defaultProfile = {
  age: null,
  goal: null,
  duration: null,
  hunger: null,
  energy: null,
  bloating: null,
  sleep: null,
  diets: null,
  motivation: null,
};

const defaultState = {
  onboardingDone: false,
  protocolStarted: false,
  profile: { ...defaultProfile },
  metrics: null,
  currentDay: 1,
  completedDays: [],
  streak: 0,
  metabolicProgression: 0,
  trackingEntries: [],
  bonusProgress: {},
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw);
    return { ...defaultState, ...parsed, profile: { ...defaultProfile, ...parsed.profile } };
  } catch {
    return { ...defaultState };
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const setProfileAnswer = (questionId, optionIndex) => {
    setState((s) => ({
      ...s,
      profile: { ...s.profile, [questionId]: optionIndex },
    }));
  };

  const finishOnboarding = () => {
    setState((s) => {
      const metrics = computeMetrics(s.profile);
      return { ...s, metrics, onboardingDone: true };
    });
  };

  const startProtocol = () => {
    setState((s) => ({ ...s, protocolStarted: true }));
  };

  const completeDay = (day) => {
    setState((s) => {
      if (s.completedDays.includes(day)) return s;
      const completedDays = [...s.completedDays, day].sort((a, b) => a - b);
      const progression = Math.min(100, Math.round((completedDays.length / 21) * 100));
      return {
        ...s,
        completedDays,
        streak: s.streak + 1,
        metabolicProgression: progression,
        currentDay: Math.min(21, completedDays.length + 1),
      };
    });
  };

  const addTrackingEntry = (entry) => {
    setState((s) => ({
      ...s,
      trackingEntries: [
        ...s.trackingEntries,
        { id: Date.now(), date: new Date().toISOString(), ...entry },
      ],
    }));
  };

  const toggleBonusItem = (bonusId, index) => {
    setState((s) => {
      const current = s.bonusProgress[bonusId] || [];
      const updated = current.includes(index)
        ? current.filter((i) => i !== index)
        : [...current, index];
      return { ...s, bonusProgress: { ...s.bonusProgress, [bonusId]: updated } };
    });
  };

  const updateProfileAnswers = (answers) => {
    setState((s) => ({ ...s, profile: { ...s.profile, ...answers } }));
  };

  const restartProtocol = () => {
    setState((s) => ({
      ...s,
      protocolStarted: false,
      currentDay: 1,
      completedDays: [],
      streak: 0,
      metabolicProgression: 0,
      trackingEntries: [],
      bonusProgress: {},
    }));
  };

  const resetAll = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({ ...defaultState });
  };

  const value = {
    state,
    setProfileAnswer,
    updateProfileAnswers,
    finishOnboarding,
    startProtocol,
    completeDay,
    addTrackingEntry,
    toggleBonusItem,
    restartProtocol,
    resetAll,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
