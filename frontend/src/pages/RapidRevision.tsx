import { useRouter } from '@tanstack/react-router';
import { ArrowLeft, Zap, BookOpen, AlertCircle } from 'lucide-react';
import { getChapterById } from '../lib/gameData';

interface RapidRevisionProps {
  chapterId: string;
}

export default function RapidRevision({ chapterId }: RapidRevisionProps) {
  const router = useRouter();
  const chapter = getChapterById(chapterId);

  if (!chapter) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted-foreground">Chapter not found</p>
        <button onClick={() => router.navigate({ to: '/' })} className="mt-4 text-gold underline">Go Home</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.12 0.015 265)' }}>
      <div className="sticky top-0 z-10 px-4 py-3 border-b border-arena-border flex items-center gap-3"
        style={{ background: 'oklch(0.13 0.018 265 / 0.95)', backdropFilter: 'blur(8px)' }}>
        <button
          onClick={() => router.history.back()}
          className="p-2 rounded-lg border border-arena-border"
          style={{ background: 'oklch(0.18 0.02 265)' }}
        >
          <ArrowLeft size={16} className="text-foreground" />
        </button>
        <div>
          <p className="text-xs font-body uppercase tracking-widest text-gold">Rapid Revision</p>
          <h1 className="font-arena font-bold text-sm text-foreground truncate">{chapter.name}</h1>
        </div>
      </div>

      <div className="px-4 py-4 max-w-lg mx-auto space-y-4">
        {/* Cheat Sheet */}
        <div className="rounded-xl p-4 border" style={{ background: 'oklch(0.65 0.2 145 / 0.08)', borderColor: 'oklch(0.65 0.2 145 / 0.4)' }}>
          <div className="flex items-center gap-2 mb-3">
            <Zap size={16} style={{ color: 'oklch(0.65 0.2 145)' }} />
            <h2 className="font-arena font-bold text-sm uppercase tracking-wider" style={{ color: 'oklch(0.65 0.2 145)' }}>
              ⚡ 10-BULLET CHEAT SHEET
            </h2>
          </div>
          <div className="space-y-2">
            {chapter.rapidRevision.cheatSheet.map((point, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="font-arena font-bold text-xs shrink-0 mt-0.5" style={{ color: 'oklch(0.65 0.2 145)' }}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-sm font-body text-foreground leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Probable Questions */}
        <div className="rounded-xl p-4 border" style={{ background: 'oklch(0.78 0.18 85 / 0.08)', borderColor: 'oklch(0.78 0.18 85 / 0.4)' }}>
          <div className="flex items-center gap-2 mb-3">
            <BookOpen size={16} className="text-gold" />
            <h2 className="font-arena font-bold text-sm text-gold uppercase tracking-wider">
              🎯 5 PROBABLE BOARD QUESTIONS
            </h2>
          </div>
          <div className="space-y-2">
            {chapter.rapidRevision.probableQuestions.map((q, idx) => (
              <div key={idx} className="flex items-start gap-2 p-2 rounded-lg"
                style={{ background: 'oklch(0.78 0.18 85 / 0.08)' }}>
                <span className="font-arena font-bold text-xs shrink-0 mt-0.5 text-gold">Q{idx + 1}</span>
                <p className="text-sm font-body text-foreground">{q}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tricky Terms */}
        <div className="rounded-xl p-4 border" style={{ background: 'oklch(0.62 0.25 25 / 0.08)', borderColor: 'oklch(0.62 0.25 25 / 0.4)' }}>
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle size={16} style={{ color: 'oklch(0.72 0.22 30)' }} />
            <h2 className="font-arena font-bold text-sm uppercase tracking-wider" style={{ color: 'oklch(0.72 0.22 30)' }}>
              ⚠️ 5 TRICKY TERMS
            </h2>
          </div>
          <div className="space-y-2">
            {chapter.rapidRevision.trickyTerms.map((item, idx) => (
              <div key={idx} className="rounded-lg p-3 border"
                style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}>
                <p className="font-arena font-bold text-sm mb-1" style={{ color: 'oklch(0.72 0.22 30)' }}>
                  {item.term}
                </p>
                <p className="text-xs font-body text-foreground leading-relaxed">{item.definition}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Start Quiz Button */}
        <button
          onClick={() => router.navigate({ to: `/quiz/${chapterId}` })}
          className="w-full rounded-xl p-4 font-arena font-black text-base transition-all duration-200 hover:scale-105 active:scale-95"
          style={{
            background: 'linear-gradient(135deg, oklch(0.68 0.2 65), oklch(0.78 0.18 85))',
            color: 'oklch(0.1 0.01 265)',
            boxShadow: '0 0 20px oklch(0.78 0.18 85 / 0.4)',
          }}
        >
          🎯 ENTER THE QUIZ ARENA
        </button>
      </div>
    </div>
  );
}
