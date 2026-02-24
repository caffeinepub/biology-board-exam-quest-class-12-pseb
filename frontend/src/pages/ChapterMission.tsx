import { useRouter } from '@tanstack/react-router';
import { ArrowLeft, Flame, Sword, Shield, Users, Zap, BookOpen, ChevronRight } from 'lucide-react';
import { getChapterById } from '../lib/gameData';
import { useGameState } from '../hooks/useGameState';

interface ChapterMissionProps {
  chapterId: string;
}

const LEVEL_COLORS = {
  1: { bg: 'oklch(0.65 0.2 145 / 0.15)', border: 'oklch(0.65 0.2 145 / 0.4)', text: 'oklch(0.65 0.2 145)', label: 'LEVEL 1' },
  2: { bg: 'oklch(0.78 0.18 85 / 0.15)', border: 'oklch(0.78 0.18 85 / 0.4)', text: 'oklch(0.78 0.18 85)', label: 'LEVEL 2' },
  3: { bg: 'oklch(0.62 0.25 25 / 0.15)', border: 'oklch(0.62 0.25 25 / 0.4)', text: 'oklch(0.72 0.22 30)', label: 'LEVEL 3' },
};

export default function ChapterMission({ chapterId }: ChapterMissionProps) {
  const router = useRouter();
  const { state, completeChapter } = useGameState();
  const chapter = getChapterById(chapterId);

  if (!chapter) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted-foreground">Chapter not found</p>
        <button onClick={() => router.navigate({ to: '/' })} className="mt-4 text-gold underline">Go Home</button>
      </div>
    );
  }

  const isCompleted = state.completedChapters.includes(chapterId);

  const handleComplete = () => {
    completeChapter(chapterId);
  };

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.12 0.015 265)' }}>
      {/* Header */}
      <div className="sticky top-0 z-10 px-4 py-3 border-b border-arena-border flex items-center gap-3"
        style={{ background: 'oklch(0.13 0.018 265 / 0.95)', backdropFilter: 'blur(8px)' }}>
        <button
          onClick={() => router.history.back()}
          className="p-2 rounded-lg border border-arena-border"
          style={{ background: 'oklch(0.18 0.02 265)' }}
        >
          <ArrowLeft size={16} className="text-foreground" />
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-body uppercase tracking-widest text-gold">Mission Briefing</p>
          <h1 className="font-arena font-bold text-sm text-foreground truncate">{chapter.name}</h1>
        </div>
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Flame key={i} size={12} style={{ color: i < chapter.bossProbability ? 'oklch(0.72 0.22 30)' : 'oklch(0.3 0.02 265)' }} />
          ))}
        </div>
      </div>

      <div className="px-4 py-4 max-w-lg mx-auto space-y-4">
        {/* World Introduction */}
        <div className="rounded-xl p-4 border" style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}>
          <div className="flex items-center gap-2 mb-3">
            <Zap size={16} className="text-gold" />
            <h2 className="font-arena font-bold text-sm text-gold uppercase tracking-wider">World Introduction</h2>
          </div>
          <p className="font-body text-sm text-foreground leading-relaxed">{chapter.boardImportance}</p>
          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs font-body" style={{ color: 'oklch(0.55 0.02 265)' }}>Boss Probability:</span>
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Flame key={i} size={14} style={{ color: i < chapter.bossProbability ? 'oklch(0.72 0.22 30)' : 'oklch(0.3 0.02 265)' }} />
              ))}
            </div>
          </div>
        </div>

        {/* Characters Panel */}
        <div className="rounded-xl p-4 border" style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}>
          <div className="flex items-center gap-2 mb-3">
            <Users size={16} className="text-gold" />
            <h2 className="font-arena font-bold text-sm text-gold uppercase tracking-wider">Characters</h2>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'HERO', value: chapter.characters.hero, icon: '⚔️', color: 'oklch(0.65 0.2 145)' },
              { label: 'VILLAIN', value: chapter.characters.villain, icon: '💀', color: 'oklch(0.62 0.25 25)' },
              { label: 'SIDEKICK', value: chapter.characters.sidekick, icon: '🛡️', color: 'oklch(0.78 0.18 85)' },
              { label: 'FINAL BOSS', value: chapter.characters.finalBoss, icon: '👹', color: 'oklch(0.72 0.22 30)' },
            ].map(({ label, value, icon, color }) => (
              <div key={label} className="rounded-lg p-3 border" style={{ background: 'oklch(0.13 0.018 265)', borderColor: 'oklch(0.25 0.03 265)' }}>
                <div className="text-lg mb-1">{icon}</div>
                <div className="text-xs font-arena font-bold mb-1" style={{ color }}>
                  {label}
                </div>
                <div className="text-xs font-body text-foreground leading-tight">{value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Level System */}
        <div className="rounded-xl p-4 border" style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}>
          <div className="flex items-center gap-2 mb-3">
            <Sword size={16} className="text-gold" />
            <h2 className="font-arena font-bold text-sm text-gold uppercase tracking-wider">Mission Levels</h2>
          </div>
          <div className="space-y-2">
            {chapter.missions.map((mission, idx) => {
              const colors = LEVEL_COLORS[mission.level];
              return (
                <div
                  key={idx}
                  className="rounded-lg p-3 border"
                  style={{ background: colors.bg, borderColor: colors.border }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-arena font-bold" style={{ color: colors.text }}>
                      {colors.label}
                    </span>
                    <span className="text-xs font-body px-2 py-0.5 rounded-full" style={{ background: 'oklch(0.2 0.02 265)', color: 'oklch(0.6 0.02 265)' }}>
                      {mission.marks}
                    </span>
                  </div>
                  <p className="text-sm font-body text-foreground">{mission.task}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Boss Battle */}
        <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'oklch(0.62 0.25 25 / 0.6)' }}>
          <div
            className="relative p-4"
            style={{ background: 'linear-gradient(135deg, oklch(0.2 0.06 25), oklch(0.16 0.04 25))' }}
          >
            <img
              src="/assets/generated/boss-battle-alert.dim_600x300.png"
              alt="Boss Battle"
              className="absolute inset-0 w-full h-full object-cover opacity-20"
            />
            <div className="relative z-10 flex items-center gap-2 mb-1">
              <Flame size={18} style={{ color: 'oklch(0.72 0.22 30)' }} />
              <h2 className="font-arena font-black text-base" style={{ color: 'oklch(0.88 0.18 30)' }}>
                ⚠️ BOSS BATTLE ZONE
              </h2>
            </div>
            <p className="text-xs font-body" style={{ color: 'oklch(0.65 0.1 30)' }}>
              Most probable 5-mark board questions
            </p>
          </div>
          <div className="p-4 space-y-4" style={{ background: 'oklch(0.15 0.03 25 / 0.5)' }}>
            {chapter.bossBattles.map((battle, idx) => (
              <div key={idx} className="rounded-lg p-3 border" style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}>
                <p className="font-body font-semibold text-sm text-foreground mb-3">
                  Q{idx + 1}: {battle.question}
                </p>
                <div className="space-y-1 mb-3">
                  <p className="text-xs font-arena font-bold text-gold uppercase tracking-wider mb-2">Answer Structure:</p>
                  {battle.answerStructure.map((step, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-xs font-body" style={{ color: 'oklch(0.65 0.2 145)' }}>→</span>
                      <p className="text-xs font-body text-foreground">{step}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-lg p-2 mb-3" style={{ background: 'oklch(0.78 0.18 85 / 0.1)', border: '1px solid oklch(0.78 0.18 85 / 0.2)' }}>
                  <p className="text-xs font-body text-gold">📐 {battle.diagramReminder}</p>
                </div>
                <div className="flex flex-wrap gap-1">
                  {battle.keywords.map((kw) => (
                    <span key={kw} className="text-xs font-body px-2 py-0.5 rounded-full font-semibold"
                      style={{ background: 'oklch(0.62 0.25 25 / 0.2)', color: 'oklch(0.82 0.18 30)', border: '1px solid oklch(0.62 0.25 25 / 0.3)' }}>
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Diagrams */}
        <div className="rounded-xl p-4 border" style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}>
          <div className="flex items-center gap-2 mb-3">
            <BookOpen size={16} className="text-gold" />
            <h2 className="font-arena font-bold text-sm text-gold uppercase tracking-wider">Key Diagrams</h2>
          </div>
          <div className="space-y-2">
            {chapter.diagrams.map((diagram) => {
              const diagramKey = `${chapterId}-${diagram}`;
              const isDone = state.completedDiagrams.includes(diagramKey);
              return (
                <div key={diagram} className="flex items-center justify-between p-2 rounded-lg"
                  style={{ background: 'oklch(0.13 0.018 265)' }}>
                  <span className="text-sm font-body text-foreground">📐 {diagram}</span>
                  <span className="text-xs font-arena font-bold" style={{ color: isDone ? 'oklch(0.65 0.2 145)' : 'oklch(0.78 0.18 85)' }}>
                    {isDone ? '✓ +100 XP' : '+100 XP'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* XP Reward */}
        <div className="rounded-xl p-4 border text-center"
          style={{ background: 'oklch(0.78 0.18 85 / 0.1)', borderColor: 'oklch(0.78 0.18 85 / 0.4)' }}>
          <div className="font-arena font-black text-2xl text-gold">+{chapter.xpReward} XP</div>
          <p className="font-body text-sm mt-1" style={{ color: 'oklch(0.65 0.08 85)' }}>
            Complete this chapter to earn XP
          </p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => router.navigate({ to: `/revision/${chapterId}` })}
            className="rounded-xl p-4 border font-arena font-bold text-sm transition-all duration-200 hover:scale-105 active:scale-95"
            style={{ background: 'oklch(0.65 0.2 145 / 0.15)', borderColor: 'oklch(0.65 0.2 145 / 0.5)', color: 'oklch(0.65 0.2 145)' }}
          >
            ⚡ RAPID REVISION
          </button>
          <button
            onClick={() => router.navigate({ to: `/quiz/${chapterId}` })}
            className="rounded-xl p-4 border font-arena font-bold text-sm transition-all duration-200 hover:scale-105 active:scale-95"
            style={{ background: 'oklch(0.78 0.18 85 / 0.15)', borderColor: 'oklch(0.78 0.18 85 / 0.5)', color: 'oklch(0.78 0.18 85)' }}
          >
            🎯 START QUIZ
          </button>
        </div>

        {!isCompleted && (
          <button
            onClick={handleComplete}
            className="w-full rounded-xl p-4 font-arena font-black text-base transition-all duration-200 hover:scale-105 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, oklch(0.68 0.2 65), oklch(0.78 0.18 85))',
              color: 'oklch(0.1 0.01 265)',
              boxShadow: '0 0 20px oklch(0.78 0.18 85 / 0.4)',
            }}
          >
            ✅ MARK CHAPTER COMPLETE (+500 XP)
          </button>
        )}

        {isCompleted && (
          <div className="rounded-xl p-4 text-center border"
            style={{ background: 'oklch(0.65 0.2 145 / 0.1)', borderColor: 'oklch(0.65 0.2 145 / 0.4)' }}>
            <p className="font-arena font-bold text-gold">🏆 MISSION COMPLETE!</p>
            <p className="font-body text-sm mt-1" style={{ color: 'oklch(0.65 0.2 145)' }}>
              Chapter cleared. XP earned!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
