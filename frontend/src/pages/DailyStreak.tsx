import { useState } from 'react';
import { useRouter } from '@tanstack/react-router';
import { ArrowLeft, Flame, Trophy } from 'lucide-react';
import { CHAPTERS } from '../lib/gameData';
import { useGameState } from '../hooks/useGameState';
import { StreakEntry } from '../lib/gameStore';

const MOTIVATIONAL_MESSAGES = [
  "UNSTOPPABLE! You're on fire, Angel! 🔥",
  "Day {streak}! The board exam doesn't stand a chance! ⚔️",
  "LEGENDARY GRIND! Keep this streak alive! 💪",
  "Day {streak} of domination! Biology bows to you! 🧬",
  "THE STREAK CONTINUES! You're built different! 👑",
];

export default function DailyStreak() {
  const router = useRouter();
  const { state, logStreak } = useGameState();
  const [chapter, setChapter] = useState('');
  const [minutes, setMinutes] = useState('');
  const [weakAreas, setWeakAreas] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!chapter || !minutes) return;
    const entry: StreakEntry = {
      date: new Date().toISOString().split('T')[0],
      chapterCompleted: chapter,
      minutesStudied: parseInt(minutes, 10),
      weakAreas,
    };
    logStreak(entry);
    setSubmitted(true);
  };

  const msgTemplate = MOTIVATIONAL_MESSAGES[state.streak % MOTIVATIONAL_MESSAGES.length];
  const motivationalMsg = msgTemplate.replace('{streak}', String(state.streak));

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.12 0.015 265)' }}>
      <div className="sticky top-0 z-10 px-4 py-3 border-b border-arena-border flex items-center gap-3"
        style={{ background: 'oklch(0.13 0.018 265 / 0.95)', backdropFilter: 'blur(8px)' }}>
        <button onClick={() => router.history.back()} className="p-2 rounded-lg border border-arena-border" style={{ background: 'oklch(0.18 0.02 265)' }}>
          <ArrowLeft size={16} className="text-foreground" />
        </button>
        <div>
          <p className="text-xs font-body uppercase tracking-widest text-gold">Daily Check-In</p>
          <h1 className="font-arena font-bold text-sm text-foreground">Study Streak Tracker</h1>
        </div>
      </div>

      <div className="px-4 py-4 max-w-lg mx-auto space-y-4">
        {/* Streak Counter */}
        <div className="rounded-xl p-6 border text-center"
          style={{ background: 'oklch(0.72 0.22 30 / 0.1)', borderColor: 'oklch(0.72 0.22 30 / 0.4)' }}>
          <Flame size={40} className="mx-auto mb-2" style={{ color: 'oklch(0.72 0.22 30)', filter: 'drop-shadow(0 0 12px oklch(0.72 0.22 30 / 0.6))' }} />
          <div className="font-arena font-black text-5xl" style={{ color: 'oklch(0.72 0.22 30)', textShadow: '0 0 20px oklch(0.72 0.22 30 / 0.5)' }}>
            {state.streak}
          </div>
          <p className="font-arena font-bold text-sm mt-1" style={{ color: 'oklch(0.82 0.15 30)' }}>
            DAY STREAK 🔥
          </p>
          <p className="font-body text-xs mt-2" style={{ color: 'oklch(0.65 0.1 30)' }}>
            Last check-in: {state.lastStreakDate || 'Never'}
          </p>
        </div>

        {submitted ? (
          <div className="rounded-xl p-6 border text-center animate-slide-up"
            style={{ background: 'oklch(0.65 0.2 145 / 0.1)', borderColor: 'oklch(0.65 0.2 145 / 0.4)' }}>
            <Trophy size={32} className="mx-auto mb-3" style={{ color: 'oklch(0.65 0.2 145)' }} />
            <p className="font-arena font-black text-lg text-gold">{motivationalMsg}</p>
            <p className="font-body text-sm mt-2" style={{ color: 'oklch(0.65 0.2 145)' }}>
              Streak updated to {state.streak} days!
            </p>
            <button
              onClick={() => router.navigate({ to: '/' })}
              className="mt-4 rounded-xl px-6 py-3 font-arena font-bold text-sm transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg, oklch(0.68 0.2 65), oklch(0.78 0.18 85))', color: 'oklch(0.1 0.01 265)' }}
            >
              BACK TO HOME BASE
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl p-4 border" style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}>
              <h2 className="font-arena font-bold text-sm text-gold mb-4 uppercase tracking-wider">
                📋 TODAY'S MISSION REPORT
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-arena font-bold text-gold mb-2 uppercase tracking-wider">
                    Chapter Completed Today
                  </label>
                  <select
                    value={chapter}
                    onChange={(e) => setChapter(e.target.value)}
                    className="w-full rounded-lg p-3 text-sm font-body border outline-none"
                    style={{ background: 'oklch(0.13 0.018 265)', borderColor: 'oklch(0.28 0.03 265)', color: 'oklch(0.9 0.01 265)' }}
                  >
                    <option value="">Select chapter...</option>
                    {CHAPTERS.map((c) => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-arena font-bold text-gold mb-2 uppercase tracking-wider">
                    Minutes Studied
                  </label>
                  <input
                    type="number"
                    value={minutes}
                    onChange={(e) => setMinutes(e.target.value)}
                    placeholder="e.g., 90"
                    min="1"
                    className="w-full rounded-lg p-3 text-sm font-body border outline-none"
                    style={{ background: 'oklch(0.13 0.018 265)', borderColor: 'oklch(0.28 0.03 265)', color: 'oklch(0.9 0.01 265)' }}
                  />
                </div>

                <div>
                  <label className="block text-xs font-arena font-bold text-gold mb-2 uppercase tracking-wider">
                    Weak Areas (Optional)
                  </label>
                  <textarea
                    value={weakAreas}
                    onChange={(e) => setWeakAreas(e.target.value)}
                    placeholder="e.g., DNA replication steps, Menstrual cycle hormones..."
                    rows={3}
                    className="w-full rounded-lg p-3 text-sm font-body border outline-none resize-none"
                    style={{ background: 'oklch(0.13 0.018 265)', borderColor: 'oklch(0.28 0.03 265)', color: 'oklch(0.9 0.01 265)' }}
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={!chapter || !minutes}
              className="w-full rounded-xl p-4 font-arena font-black text-base transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              style={{
                background: 'linear-gradient(135deg, oklch(0.68 0.2 65), oklch(0.78 0.18 85))',
                color: 'oklch(0.1 0.01 265)',
                boxShadow: '0 0 20px oklch(0.78 0.18 85 / 0.4)',
              }}
            >
              🔥 LOG TODAY'S GRIND
            </button>

            {/* History */}
            {state.streakHistory.length > 0 && (
              <div className="rounded-xl p-4 border" style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}>
                <h3 className="font-arena font-bold text-xs text-gold uppercase tracking-wider mb-3">Recent Sessions</h3>
                <div className="space-y-2">
                  {state.streakHistory.slice(-5).reverse().map((entry, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs font-body p-2 rounded-lg"
                      style={{ background: 'oklch(0.13 0.018 265)' }}>
                      <span style={{ color: 'oklch(0.55 0.02 265)' }}>{entry.date}</span>
                      <span className="text-foreground truncate mx-2 flex-1">{entry.chapterCompleted}</span>
                      <span className="text-gold shrink-0">{entry.minutesStudied}min</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
