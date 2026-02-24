import { Rank, getRankFromXP } from './gameData';

export interface MistakeEntry {
  id: string;
  chapterId: string;
  chapterName: string;
  questionId: string;
  questionText: string;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
  timestamp: number;
}

export interface StreakEntry {
  date: string;
  chapterCompleted: string;
  minutesStudied: number;
  weakAreas: string;
}

export interface TimerSession {
  id: string;
  chapterId: string;
  startTime: number;
  completed: boolean;
}

export interface GameState {
  xp: number;
  rank: Rank;
  streak: number;
  lastStreakDate: string;
  completedChapters: string[];
  completedDiagrams: string[];
  mistakes: MistakeEntry[];
  streakHistory: StreakEntry[];
  timerSessions: TimerSession[];
}

const STORAGE_KEY = 'biology_quest_state';

const defaultState: GameState = {
  xp: 0,
  rank: 'Bronze',
  streak: 0,
  lastStreakDate: '',
  completedChapters: [],
  completedDiagrams: [],
  mistakes: [],
  streakHistory: [],
  timerSessions: [],
};

export function loadGameState(): GameState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as GameState;
      return { ...defaultState, ...parsed };
    }
  } catch {
    // ignore
  }
  return { ...defaultState };
}

export function saveGameState(state: GameState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function addXP(state: GameState, amount: number): GameState {
  const newXP = state.xp + amount;
  const newRank = getRankFromXP(newXP);
  return { ...state, xp: newXP, rank: newRank };
}

export function completeChapter(state: GameState, chapterId: string): GameState {
  if (state.completedChapters.includes(chapterId)) return state;
  const newState = addXP(state, 500);
  return { ...newState, completedChapters: [...newState.completedChapters, chapterId] };
}

export function completeDiagram(state: GameState, diagramId: string): GameState {
  if (state.completedDiagrams.includes(diagramId)) return state;
  const newState = addXP(state, 100);
  return { ...newState, completedDiagrams: [...newState.completedDiagrams, diagramId] };
}

export function addMistake(state: GameState, mistake: MistakeEntry): GameState {
  const existing = state.mistakes.findIndex(m => m.questionId === mistake.questionId);
  if (existing >= 0) {
    const updated = [...state.mistakes];
    updated[existing] = mistake;
    return { ...state, mistakes: updated };
  }
  return { ...state, mistakes: [...state.mistakes, mistake] };
}

export function removeMistake(state: GameState, questionId: string): GameState {
  return { ...state, mistakes: state.mistakes.filter(m => m.questionId !== questionId) };
}

export function logStreak(state: GameState, entry: StreakEntry): GameState {
  const today = new Date().toISOString().split('T')[0];
  const isNewDay = state.lastStreakDate !== today;
  const newStreak = isNewDay ? state.streak + 1 : state.streak;
  return {
    ...state,
    streak: newStreak,
    lastStreakDate: today,
    streakHistory: [...state.streakHistory, entry],
  };
}

export function addTimerSession(state: GameState, session: TimerSession): GameState {
  return { ...state, timerSessions: [...state.timerSessions, session] };
}

export function completeTimerSession(state: GameState, sessionId: string): GameState {
  return {
    ...state,
    timerSessions: state.timerSessions.map(s =>
      s.id === sessionId ? { ...s, completed: true } : s
    ),
  };
}
