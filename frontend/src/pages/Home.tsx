import { useRouter } from '@tanstack/react-router';
import { Sword, Flame, Trophy, Star, Zap, BookOpen, Moon } from 'lucide-react';
import { useGameState } from '../hooks/useGameState';
import { KINGDOMS, RANK_THRESHOLDS, getNextRankThreshold } from '../lib/gameData';

const RANK_COLORS: Record<string, string> = {
  Bronze: 'oklch(0.65 0.12 55)',
  Silver: 'oklch(0.75 0.04 265)',
  Gold: 'oklch(0.78 0.18 85)',
  Topper: 'oklch(0.72 0.22 30)',
};

const RANK_EMOJIS: Record<string, string> = {
  Bronze: '🥉',
  Silver: '🥈',
  Gold: '🥇',
  Topper: '👑',
};

const MOTIVATIONAL = [
  "You're built different, Angel! 🔥",
  "Board exam? More like BOSS FIGHT! ⚔️",
  "Every chapter you clear = one step closer to 90+! 🎯",
  "The grind never stops. Neither do you! 💪",
  "Biology is your battlefield. DOMINATE IT! 🧬",
];

export default function Home() {
  const router = useRouter();
  const { state } = useGameState();
  const nextRank = getNextRankThreshold(state.xp);
  const currentRankThreshold = RANK_THRESHOLDS[state.rank];
  const nextThreshold = nextRank?.threshold ?? currentRankThreshold + 1000;
  const xpInCurrentRank = state.xp - currentRankThreshold;
  const xpNeeded = nextThreshold - currentRankThreshold;
  const progress = Math.min((xpInCurrentRank / xpNeeded) * 100, 100);
  const motivational = MOTIVATIONAL[Math.floor(Date.now() / 86400000) % MOTIVATIONAL.length];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/generated/bg-home.dim_1920x1080.png')" }}
      />
      <div className="absolute inset-0" style={{ background: 'oklch(0.12 0.015 265 / 0.85)' }} />

      <div className="relative z-10 px-4 pt-8 pb-4 max-w-lg mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-muted-foreground font-body text-sm uppercase tracking-widest">Welcome back</p>
            <h1 className="font-arena text-2xl font-black text-gold leading-tight">
              ANGEL ⚔️
            </h1>
            <p className="text-xs font-body mt-0.5" style={{ color: 'oklch(0.65 0.02 265)' }}>
              Class 12 · PSEB · Goal: 90+
            </p>
          </div>
          <div className="text-right">
            <div
              className="text-3xl font-arena font-black"
              style={{ color: RANK_COLORS[state.rank], textShadow: `0 0 20px ${RANK_COLORS[state.rank]}` }}
            >
              {RANK_EMOJIS[state.rank]}
            </div>
            <div className="text-xs font-arena font-bold mt-0.5" style={{ color: RANK_COLORS[state.rank] }}>
              {state.rank.toUpperCase()}
            </div>
          </div>
        </div>

        {/* Motivational Banner */}
        <div
          className="rounded-xl p-3 mb-5 border"
          style={{
            background: 'oklch(0.18 0.03 85 / 0.4)',
            borderColor: 'oklch(0.78 0.18 85 / 0.3)',
          }}
        >
          <p className="font-body font-semibold text-sm text-center" style={{ color: 'oklch(0.88 0.12 85)' }}>
            {motivational}
          </p>
        </div>

        {/* XP Bar */}
        <div
          className="rounded-xl p-4 mb-5 border"
          style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Zap size={16} className="text-gold" />
              <span className="font-arena text-sm font-bold text-gold">{state.xp.toLocaleString()} XP</span>
            </div>
            <span className="text-xs font-body" style={{ color: 'oklch(0.55 0.02 265)' }}>
              {nextRank ? `${nextRank.threshold - state.xp} XP to ${nextRank.rank}` : 'MAX RANK!'}
            </span>
          </div>
          <div className="h-3 rounded-full overflow-hidden" style={{ background: 'oklch(0.22 0.025 265)' }}>
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, oklch(0.68 0.2 65), oklch(0.78 0.18 85))',
                boxShadow: '0 0 8px oklch(0.78 0.18 85 / 0.6)',
              }}
            />
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs font-body" style={{ color: 'oklch(0.55 0.02 265)' }}>
              {state.rank}
            </span>
            <span className="text-xs font-body" style={{ color: 'oklch(0.55 0.02 265)' }}>
              {nextRank?.rank ?? '🏆 TOPPER'}
            </span>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div
            className="rounded-xl p-3 text-center border"
            style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}
          >
            <Flame size={18} className="mx-auto mb-1" style={{ color: 'oklch(0.72 0.22 30)' }} />
            <div className="font-arena font-black text-lg" style={{ color: 'oklch(0.72 0.22 30)' }}>
              {state.streak}
            </div>
            <div className="text-xs font-body" style={{ color: 'oklch(0.55 0.02 265)' }}>Day Streak</div>
          </div>
          <div
            className="rounded-xl p-3 text-center border"
            style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}
          >
            <Trophy size={18} className="mx-auto mb-1 text-gold" />
            <div className="font-arena font-black text-lg text-gold">
              {state.completedChapters.length}
            </div>
            <div className="text-xs font-body" style={{ color: 'oklch(0.55 0.02 265)' }}>Chapters</div>
          </div>
          <div
            className="rounded-xl p-3 text-center border"
            style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}
          >
            <Star size={18} className="mx-auto mb-1" style={{ color: 'oklch(0.65 0.2 145)' }} />
            <div className="font-arena font-black text-lg" style={{ color: 'oklch(0.65 0.2 145)' }}>
              {state.mistakes.length}
            </div>
            <div className="text-xs font-body" style={{ color: 'oklch(0.55 0.02 265)' }}>Mistakes</div>
          </div>
        </div>

        {/* Special Modes */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            onClick={() => router.navigate({ to: '/prediction' })}
            className="rounded-xl p-4 border text-left transition-all duration-200 hover:scale-105 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, oklch(0.22 0.06 30), oklch(0.18 0.04 30))',
              borderColor: 'oklch(0.62 0.25 25 / 0.5)',
              boxShadow: '0 0 12px oklch(0.62 0.25 25 / 0.2)',
            }}
          >
            <Flame size={20} style={{ color: 'oklch(0.72 0.22 30)' }} className="mb-2" />
            <div className="font-arena font-bold text-sm" style={{ color: 'oklch(0.88 0.15 30)' }}>
              BOARD EXAM
            </div>
            <div className="font-arena font-bold text-sm" style={{ color: 'oklch(0.88 0.15 30)' }}>
              PREDICTION
            </div>
            <div className="text-xs font-body mt-1" style={{ color: 'oklch(0.65 0.08 30)' }}>
              Hot topics 🔥
            </div>
          </button>
          <button
            onClick={() => router.navigate({ to: '/night-before' })}
            className="rounded-xl p-4 border text-left transition-all duration-200 hover:scale-105 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, oklch(0.18 0.04 265), oklch(0.15 0.03 280))',
              borderColor: 'oklch(0.55 0.22 265 / 0.5)',
              boxShadow: '0 0 12px oklch(0.55 0.22 265 / 0.2)',
            }}
          >
            <Moon size={20} style={{ color: 'oklch(0.72 0.18 265)' }} className="mb-2" />
            <div className="font-arena font-bold text-sm" style={{ color: 'oklch(0.85 0.12 265)' }}>
              NIGHT BEFORE
            </div>
            <div className="font-arena font-bold text-sm" style={{ color: 'oklch(0.85 0.12 265)' }}>
              EXAM MODE
            </div>
            <div className="text-xs font-body mt-1" style={{ color: 'oklch(0.6 0.06 265)' }}>
              Ultra-short notes ⚡
            </div>
          </button>
        </div>

        {/* Board Paper Simulation */}
        {state.xp >= 3000 && (
          <button
            onClick={() => router.navigate({ to: '/board-paper' })}
            className="w-full rounded-xl p-4 mb-6 border text-center transition-all duration-200 hover:scale-105 active:scale-95 animate-pulse-gold"
            style={{
              background: 'linear-gradient(135deg, oklch(0.22 0.08 85), oklch(0.18 0.06 65))',
              borderColor: 'oklch(0.78 0.18 85)',
            }}
          >
            <div className="font-arena font-black text-lg text-gold">
              🏆 FINAL BOSS UNLOCKED!
            </div>
            <div className="font-body text-sm mt-1" style={{ color: 'oklch(0.75 0.1 85)' }}>
              Board Paper Simulation Mode
            </div>
          </button>
        )}

        {/* Kingdoms */}
        <h2 className="font-arena font-bold text-base text-gold mb-3 uppercase tracking-wider">
          ⚔️ Choose Your Kingdom
        </h2>
        <div className="grid grid-cols-1 gap-3">
          {KINGDOMS.map((kingdom) => (
            <button
              key={kingdom.id}
              onClick={() => router.navigate({ to: `/kingdom/${kingdom.id}` })}
              className="relative rounded-xl overflow-hidden border text-left transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              style={{ borderColor: 'oklch(0.35 0.04 265)' }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${kingdom.bannerImage}')` }}
              />
              <div
                className="absolute inset-0"
                style={{ background: 'oklch(0.1 0.015 265 / 0.75)' }}
              />
              <div className="relative z-10 p-4 flex items-center justify-between">
                <div>
                  <div className="text-2xl mb-1">{kingdom.emoji}</div>
                  <div className="font-arena font-bold text-base text-foreground">
                    {kingdom.name}
                  </div>
                  <div className="font-body text-xs mt-0.5" style={{ color: 'oklch(0.65 0.02 265)' }}>
                    {kingdom.tagline}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-body text-xs" style={{ color: 'oklch(0.55 0.02 265)' }}>
                    {kingdom.chapters.length} chapters
                  </div>
                  <Sword size={20} className="ml-auto mt-2 text-gold" />
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center pb-2">
          <p className="text-xs font-body" style={{ color: 'oklch(0.4 0.02 265)' }}>
            Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-gold transition-colors"
            >
              caffeine.ai
            </a>{' '}
            · © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </div>
  );
}
