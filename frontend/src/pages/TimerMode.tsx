import { useState, useEffect, useRef } from 'react';
import { useRouter } from '@tanstack/react-router';
import { ArrowLeft, Play, Pause, RotateCcw, CheckCircle } from 'lucide-react';
import { CHAPTERS } from '../lib/gameData';
import { useGameState } from '../hooks/useGameState';

const TIMER_DURATION = 45 * 60;

export default function TimerMode() {
  const router = useRouter();
  const { addTimerSession, completeTimerSession } = useGameState();
  const [selectedChapter, setSelectedChapter] = useState('');
  const [timeLeft, setTimeLeft] = useState(TIMER_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsCompleted(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, timeLeft]);

  useEffect(() => {
    if (isCompleted && sessionId) {
      completeTimerSession(sessionId);
    }
  }, [isCompleted, sessionId, completeTimerSession]);

  const handleStart = () => {
    if (!selectedChapter) return;
    const id = `timer-${Date.now()}`;
    setSessionId(id);
    addTimerSession({ id, chapterId: selectedChapter, startTime: Date.now(), completed: false });
    setIsRunning(true);
  };

  const handlePause = () => setIsRunning(false);
  const handleResume = () => setIsRunning(true);

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(TIMER_DURATION);
    setIsCompleted(false);
    setSessionId(null);
    setSelectedChapter('');
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = ((TIMER_DURATION - timeLeft) / TIMER_DURATION) * 100;
  const circumference = 2 * Math.PI * 80;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  const hasStarted = timeLeft < TIMER_DURATION;

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.12 0.015 265)' }}>
      <div
        className="sticky top-0 z-10 px-4 py-3 border-b border-arena-border flex items-center gap-3"
        style={{ background: 'oklch(0.13 0.018 265 / 0.95)', backdropFilter: 'blur(8px)' }}
      >
        <button
          onClick={() => router.history.back()}
          className="p-2 rounded-lg border border-arena-border"
          style={{ background: 'oklch(0.18 0.02 265)' }}
        >
          <ArrowLeft size={16} className="text-foreground" />
        </button>
        <div>
          <p className="text-xs font-body uppercase tracking-widest text-gold">Focus Sprint</p>
          <h1 className="font-arena font-bold text-sm text-foreground">45-Minute Timer Mode</h1>
        </div>
      </div>

      <div className="px-4 py-6 max-w-lg mx-auto">
        {isCompleted ? (
          <div className="text-center space-y-5 animate-slide-up">
            <div
              className="rounded-2xl p-8 border"
              style={{
                background: 'oklch(0.78 0.18 85 / 0.1)',
                borderColor: 'oklch(0.78 0.18 85 / 0.5)',
                boxShadow: '0 0 30px oklch(0.78 0.18 85 / 0.2)',
              }}
            >
              <CheckCircle
                size={56}
                className="mx-auto mb-4 text-gold"
                style={{ filter: 'drop-shadow(0 0 12px oklch(0.78 0.18 85 / 0.6))' }}
              />
              <h2 className="font-arena font-black text-2xl text-gold">MISSION COMPLETE!</h2>
              <p className="font-body text-sm mt-2" style={{ color: 'oklch(0.65 0.08 85)' }}>
                45 minutes of pure focus! You're a BEAST! 🔥
              </p>
              <div
                className="mt-4 p-3 rounded-xl"
                style={{
                  background: 'oklch(0.78 0.18 85 / 0.15)',
                  border: '1px solid oklch(0.78 0.18 85 / 0.3)',
                }}
              >
                <p className="font-arena font-bold text-sm text-gold">🏆 STREAK BONUS UNLOCKED!</p>
                <p className="text-xs font-body mt-1" style={{ color: 'oklch(0.65 0.08 85)' }}>
                  Log this session to your streak tracker
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => router.navigate({ to: '/streak' })}
                className="rounded-xl p-4 font-arena font-bold text-sm transition-all hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, oklch(0.68 0.2 65), oklch(0.78 0.18 85))',
                  color: 'oklch(0.1 0.01 265)',
                }}
              >
                🔥 LOG TO STREAK
              </button>
              <button
                onClick={handleReset}
                className="rounded-xl p-4 font-arena font-bold text-sm border transition-all hover:scale-105"
                style={{ borderColor: 'oklch(0.28 0.03 265)', color: 'oklch(0.65 0.02 265)' }}
              >
                ↺ NEW SESSION
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Chapter Selection */}
            {!hasStarted && (
              <div
                className="rounded-xl p-4 border"
                style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}
              >
                <label className="block text-xs font-arena font-bold text-gold mb-2 uppercase tracking-wider">
                  Select Chapter to Focus On
                </label>
                <select
                  value={selectedChapter}
                  onChange={(e) => setSelectedChapter(e.target.value)}
                  className="w-full rounded-lg p-3 text-sm font-body border outline-none"
                  style={{
                    background: 'oklch(0.13 0.018 265)',
                    borderColor: 'oklch(0.28 0.03 265)',
                    color: 'oklch(0.9 0.01 265)',
                  }}
                >
                  <option value="">Choose your battlefield...</option>
                  {CHAPTERS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Timer Display */}
            <div className="flex flex-col items-center">
              <div className="relative w-52 h-52">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 180 180">
                  <circle
                    cx="90"
                    cy="90"
                    r="80"
                    fill="none"
                    stroke="oklch(0.22 0.025 265)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="90"
                    cy="90"
                    r="80"
                    fill="none"
                    stroke="oklch(0.78 0.18 85)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    style={{
                      transition: 'stroke-dashoffset 1s linear',
                      filter: 'drop-shadow(0 0 8px oklch(0.78 0.18 85 / 0.6))',
                    }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-arena font-black text-4xl text-gold">
                    {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                  </span>
                  <span className="text-xs font-body mt-1" style={{ color: 'oklch(0.55 0.02 265)' }}>
                    {isRunning ? 'FOCUS MODE 🔥' : hasStarted ? 'PAUSED' : 'READY'}
                  </span>
                </div>
              </div>

              {selectedChapter && (
                <p className="mt-3 text-xs font-body text-center" style={{ color: 'oklch(0.55 0.02 265)' }}>
                  Studying:{' '}
                  <span className="text-gold font-semibold">
                    {CHAPTERS.find((c) => c.id === selectedChapter)?.name}
                  </span>
                </p>
              )}
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4">
              {!hasStarted && !isRunning && (
                <button
                  onClick={handleStart}
                  disabled={!selectedChapter}
                  className="flex items-center gap-2 rounded-xl px-8 py-4 font-arena font-black text-base transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  style={{
                    background: 'linear-gradient(135deg, oklch(0.68 0.2 65), oklch(0.78 0.18 85))',
                    color: 'oklch(0.1 0.01 265)',
                    boxShadow: '0 0 20px oklch(0.78 0.18 85 / 0.4)',
                  }}
                >
                  <Play size={20} />
                  START SPRINT
                </button>
              )}

              {isRunning && (
                <button
                  onClick={handlePause}
                  className="flex items-center gap-2 rounded-xl px-8 py-4 font-arena font-black text-base transition-all hover:scale-105 active:scale-95"
                  style={{
                    background: 'oklch(0.78 0.18 85 / 0.15)',
                    color: 'oklch(0.78 0.18 85)',
                    border: '2px solid oklch(0.78 0.18 85 / 0.5)',
                  }}
                >
                  <Pause size={20} />
                  PAUSE
                </button>
              )}

              {!isRunning && hasStarted && (
                <>
                  <button
                    onClick={handleResume}
                    className="flex items-center gap-2 rounded-xl px-6 py-4 font-arena font-black text-base transition-all hover:scale-105 active:scale-95"
                    style={{
                      background: 'linear-gradient(135deg, oklch(0.68 0.2 65), oklch(0.78 0.18 85))',
                      color: 'oklch(0.1 0.01 265)',
                    }}
                  >
                    <Play size={18} />
                    RESUME
                  </button>
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-2 rounded-xl px-4 py-4 font-arena font-bold text-sm transition-all hover:scale-105 active:scale-95 border"
                    style={{ borderColor: 'oklch(0.28 0.03 265)', color: 'oklch(0.55 0.02 265)' }}
                  >
                    <RotateCcw size={16} />
                    RESET
                  </button>
                </>
              )}
            </div>

            {/* Tips */}
            <div
              className="rounded-xl p-4 border"
              style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}
            >
              <p className="font-arena font-bold text-xs text-gold mb-2 uppercase tracking-wider">
                ⚡ FOCUS SPRINT RULES
              </p>
              <ul className="space-y-1">
                {[
                  'No phone. No distractions. Pure biology.',
                  'Read, write, revise — stay active.',
                  'After 45 min, log your session for streak bonus.',
                  'Take a 10-min break, then go again!',
                ].map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs font-body text-foreground">
                    <span style={{ color: 'oklch(0.65 0.2 145)' }}>→</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
