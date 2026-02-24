import { useRouter } from '@tanstack/react-router';
import { ArrowLeft, Flame, Lock, CheckCircle, Circle, AlertTriangle } from 'lucide-react';
import { KingdomId, getKingdomById, getChaptersByKingdom } from '../lib/gameData';
import { useGameState } from '../hooks/useGameState';

interface KingdomMapProps {
  kingdomId: KingdomId;
}

const WEAK_CHAPTERS = ['molecular-basis', 'inheritance'];

export default function KingdomMap({ kingdomId }: KingdomMapProps) {
  const router = useRouter();
  const { state } = useGameState();
  const kingdom = getKingdomById(kingdomId);
  const chapters = getChaptersByKingdom(kingdomId);

  if (!kingdom) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted-foreground">Kingdom not found</p>
        <button onClick={() => router.navigate({ to: '/' })} className="mt-4 text-gold underline">
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.12 0.015 265)' }}>
      {/* Banner */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={kingdom.bannerImage}
          alt={kingdom.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'oklch(0.1 0.015 265 / 0.6)' }} />
        <button
          onClick={() => router.navigate({ to: '/' })}
          className="absolute top-4 left-4 p-2 rounded-lg border border-arena-border"
          style={{ background: 'oklch(0.16 0.02 265 / 0.9)' }}
        >
          <ArrowLeft size={18} className="text-foreground" />
        </button>
        <div className="absolute bottom-4 left-4">
          <div className="text-2xl">{kingdom.emoji}</div>
          <h1 className="font-arena font-black text-xl text-gold">{kingdom.name}</h1>
          <p className="font-body text-xs" style={{ color: 'oklch(0.65 0.02 265)' }}>{kingdom.tagline}</p>
        </div>
      </div>

      <div className="px-4 py-4 max-w-lg mx-auto">
        <p className="font-arena text-xs uppercase tracking-widest text-gold mb-4">
          ⚔️ SELECT YOUR MISSION
        </p>

        <div className="space-y-3">
          {chapters.map((chapter) => {
            const isCompleted = state.completedChapters.includes(chapter.id);
            const isWeak = WEAK_CHAPTERS.includes(chapter.id);

            return (
              <button
                key={chapter.id}
                onClick={() => router.navigate({ to: `/chapter/${chapter.id}` })}
                className="w-full rounded-xl p-4 border text-left transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
                style={{
                  background: isWeak
                    ? 'oklch(0.18 0.04 30 / 0.4)'
                    : 'oklch(0.16 0.02 265)',
                  borderColor: isWeak
                    ? 'oklch(0.62 0.25 25 / 0.5)'
                    : isCompleted
                    ? 'oklch(0.65 0.2 145 / 0.5)'
                    : 'oklch(0.28 0.03 265)',
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      {isWeak && (
                        <span
                          className="flex items-center gap-1 text-xs font-arena font-bold px-2 py-0.5 rounded-full"
                          style={{
                            background: 'oklch(0.62 0.25 25 / 0.2)',
                            color: 'oklch(0.72 0.22 30)',
                            border: '1px solid oklch(0.62 0.25 25 / 0.4)',
                          }}
                        >
                          <AlertTriangle size={10} />
                          WEAK ZONE
                        </span>
                      )}
                      {isCompleted && (
                        <span
                          className="flex items-center gap-1 text-xs font-arena font-bold px-2 py-0.5 rounded-full"
                          style={{
                            background: 'oklch(0.65 0.2 145 / 0.2)',
                            color: 'oklch(0.65 0.2 145)',
                            border: '1px solid oklch(0.65 0.2 145 / 0.4)',
                          }}
                        >
                          <CheckCircle size={10} />
                          CLEARED
                        </span>
                      )}
                    </div>
                    <h3 className="font-arena font-bold text-sm text-foreground leading-tight">
                      {chapter.name}
                    </h3>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Flame
                            key={i}
                            size={12}
                            style={{
                              color: i < chapter.bossProbability
                                ? 'oklch(0.72 0.22 30)'
                                : 'oklch(0.3 0.02 265)',
                            }}
                          />
                        ))}
                      </div>
                      <span className="text-xs font-body" style={{ color: 'oklch(0.55 0.02 265)' }}>
                        Boss Probability
                      </span>
                    </div>
                    <div className="flex items-center gap-4 mt-2">
                      <div>
                        <span className="text-xs font-body" style={{ color: 'oklch(0.55 0.02 265)' }}>
                          Hero: <span className="text-gold font-semibold">{chapter.characters.hero}</span>
                        </span>
                      </div>
                      <div>
                        <span className="text-xs font-body" style={{ color: 'oklch(0.55 0.02 265)' }}>
                          Boss: <span style={{ color: 'oklch(0.72 0.22 30)' }} className="font-semibold">{chapter.characters.finalBoss}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <div
                      className="text-xs font-arena font-bold px-2 py-1 rounded-lg"
                      style={{
                        background: 'oklch(0.78 0.18 85 / 0.15)',
                        color: 'oklch(0.78 0.18 85)',
                        border: '1px solid oklch(0.78 0.18 85 / 0.3)',
                      }}
                    >
                      +{chapter.xpReward} XP
                    </div>
                    {isCompleted ? (
                      <CheckCircle size={20} style={{ color: 'oklch(0.65 0.2 145)' }} />
                    ) : (
                      <Circle size={20} style={{ color: 'oklch(0.35 0.03 265)' }} />
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
