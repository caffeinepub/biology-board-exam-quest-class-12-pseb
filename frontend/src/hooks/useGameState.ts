import { useState, useCallback } from 'react';
import {
  GameState,
  MistakeEntry,
  StreakEntry,
  TimerSession,
  loadGameState,
  saveGameState,
  addXP as addXPFn,
  completeChapter as completeChapterFn,
  completeDiagram as completeDiagramFn,
  addMistake as addMistakeFn,
  removeMistake as removeMistakeFn,
  logStreak as logStreakFn,
  addTimerSession as addTimerSessionFn,
  completeTimerSession as completeTimerSessionFn,
} from '../lib/gameStore';

export function useGameState() {
  const [state, setState] = useState<GameState>(() => loadGameState());

  const update = useCallback((newState: GameState) => {
    setState(newState);
    saveGameState(newState);
  }, []);

  return {
    state,
    addXP: useCallback((amount: number) => {
      setState(prev => {
        const next = addXPFn(prev, amount);
        saveGameState(next);
        return next;
      });
    }, []),
    completeChapter: useCallback((chapterId: string) => {
      setState(prev => {
        const next = completeChapterFn(prev, chapterId);
        saveGameState(next);
        return next;
      });
    }, []),
    completeDiagram: useCallback((diagramId: string) => {
      setState(prev => {
        const next = completeDiagramFn(prev, diagramId);
        saveGameState(next);
        return next;
      });
    }, []),
    addMistake: useCallback((mistake: MistakeEntry) => {
      setState(prev => {
        const next = addMistakeFn(prev, mistake);
        saveGameState(next);
        return next;
      });
    }, []),
    removeMistake: useCallback((questionId: string) => {
      setState(prev => {
        const next = removeMistakeFn(prev, questionId);
        saveGameState(next);
        return next;
      });
    }, []),
    logStreak: useCallback((entry: StreakEntry) => {
      setState(prev => {
        const next = logStreakFn(prev, entry);
        saveGameState(next);
        return next;
      });
    }, []),
    addTimerSession: useCallback((session: TimerSession) => {
      setState(prev => {
        const next = addTimerSessionFn(prev, session);
        saveGameState(next);
        return next;
      });
    }, []),
    completeTimerSession: useCallback((sessionId: string) => {
      setState(prev => {
        const next = completeTimerSessionFn(prev, sessionId);
        saveGameState(next);
        return next;
      });
    }, []),
    update,
  };
}
