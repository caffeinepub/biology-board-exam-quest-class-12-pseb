import { useState } from 'react';
import { useRouter } from '@tanstack/react-router';
import { ArrowLeft, Trash2, RotateCcw, CheckCircle } from 'lucide-react';
import { useGameState } from '../hooks/useGameState';
import { MistakeEntry } from '../lib/gameStore';

export default function MistakeTracker() {
  const router = useRouter();
  const { state, removeMistake } = useGameState();
  const [retryQuestion, setRetryQuestion] = useState<MistakeEntry | null>(null);
  const [retryAnswer, setRetryAnswer] = useState('');
  const [retryResult, setRetryResult] = useState<'correct' | 'wrong' | null>(null);

  const handleRetry = (mistake: MistakeEntry) => {
    setRetryQuestion(mistake);
    setRetryAnswer('');
    setRetryResult(null);
  };

  const handleRetrySubmit = () => {
    if (!retryQuestion) return;
    const isCorrect = retryAnswer.toLowerCase().includes(retryQuestion.correctAnswer.toLowerCase().slice(0, 10));
    setRetryResult(isCorrect ? 'correct' : 'wrong');
    if (isCorrect) {
      setTimeout(() => {
        removeMistake(retryQuestion.questionId);
        setRetryQuestion(null);
        setRetryAnswer('');
        setRetryResult(null);
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.12 0.015 265)' }}>
      <div className="sticky top-0 z-10 px-4 py-3 border-b border-arena-border flex items-center gap-3"
        style={{ background: 'oklch(0.13 0.018 265 / 0.95)', backdropFilter: 'blur(8px)' }}>
        <button onClick={() => router.history.back()} className="p-2 rounded-lg border border-arena-border" style={{ background: 'oklch(0.18 0.02 265)' }}>
          <ArrowLeft size={16} className="text-foreground" />
        </button>
        <div className="flex-1">
          <p className="text-xs font-body uppercase tracking-widest" style={{ color: 'oklch(0.72 0.22 30)' }}>Review Zone</p>
          <h1 className="font-arena font-bold text-sm text-foreground">Mistake Tracker</h1>
        </div>
        <span className="font-arena font-bold text-sm" style={{ color: 'oklch(0.72 0.22 30)' }}>
          {state.mistakes.length} mistakes
        </span>
      </div>

      <div className="px-4 py-4 max-w-lg mx-auto">
        {/* Retry Modal */}
        {retryQuestion && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'oklch(0.08 0.01 265 / 0.9)' }}>
            <div className="w-full max-w-sm rounded-2xl p-5 border"
              style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.78 0.18 85 / 0.5)' }}>
              <h3 className="font-arena font-bold text-sm text-gold mb-3">⚔️ RETRY QUESTION</h3>
              <p className="text-sm font-body text-foreground mb-3">{retryQuestion.questionText}</p>
              <textarea
                value={retryAnswer}
                onChange={(e) => setRetryAnswer(e.target.value)}
                placeholder="Your answer..."
                rows={3}
                className="w-full rounded-lg p-3 text-sm font-body border outline-none resize-none mb-3"
                style={{ background: 'oklch(0.13 0.018 265)', borderColor: 'oklch(0.28 0.03 265)', color: 'oklch(0.9 0.01 265)' }}
              />
              {retryResult === 'correct' && (
                <div className="flex items-center gap-2 p-2 rounded-lg mb-3"
                  style={{ background: 'oklch(0.65 0.2 145 / 0.15)', border: '1px solid oklch(0.65 0.2 145 / 0.4)' }}>
                  <CheckCircle size={16} style={{ color: 'oklch(0.65 0.2 145)' }} />
                  <span className="text-sm font-arena font-bold" style={{ color: 'oklch(0.65 0.2 145)' }}>CORRECT! Removing from mistakes...</span>
                </div>
              )}
              {retryResult === 'wrong' && (
                <div className="p-2 rounded-lg mb-3" style={{ background: 'oklch(0.62 0.25 25 / 0.15)', border: '1px solid oklch(0.62 0.25 25 / 0.4)' }}>
                  <p className="text-xs font-body" style={{ color: 'oklch(0.72 0.22 30)' }}>Not quite. Correct answer:</p>
                  <p className="text-xs font-body text-foreground mt-1">{retryQuestion.correctAnswer}</p>
                </div>
              )}
              <div className="flex gap-2">
                <button
                  onClick={() => { setRetryQuestion(null); setRetryAnswer(''); setRetryResult(null); }}
                  className="flex-1 rounded-xl p-3 font-arena font-bold text-xs border"
                  style={{ borderColor: 'oklch(0.28 0.03 265)', color: 'oklch(0.55 0.02 265)' }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleRetrySubmit}
                  className="flex-1 rounded-xl p-3 font-arena font-bold text-xs"
                  style={{ background: 'linear-gradient(135deg, oklch(0.68 0.2 65), oklch(0.78 0.18 85))', color: 'oklch(0.1 0.01 265)' }}
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}

        {state.mistakes.length === 0 ? (
          <div className="text-center py-16">
            <CheckCircle size={48} className="mx-auto mb-4" style={{ color: 'oklch(0.65 0.2 145)' }} />
            <p className="font-arena font-bold text-lg text-gold">ZERO MISTAKES!</p>
            <p className="font-body text-sm mt-2" style={{ color: 'oklch(0.55 0.02 265)' }}>
              You're absolutely crushing it, Angel! 🔥
            </p>
            <button
              onClick={() => router.navigate({ to: '/' })}
              className="mt-6 rounded-xl px-6 py-3 font-arena font-bold text-sm"
              style={{ background: 'linear-gradient(135deg, oklch(0.68 0.2 65), oklch(0.78 0.18 85))', color: 'oklch(0.1 0.01 265)' }}
            >
              BACK TO HOME
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {state.mistakes.map((mistake) => (
              <div key={mistake.id} className="rounded-xl p-4 border"
                style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.62 0.25 25 / 0.4)' }}>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-xs font-arena font-bold px-2 py-0.5 rounded-full"
                    style={{ background: 'oklch(0.78 0.18 85 / 0.15)', color: 'oklch(0.78 0.18 85)', border: '1px solid oklch(0.78 0.18 85 / 0.3)' }}>
                    {mistake.chapterName.split(' ').slice(0, 3).join(' ')}...
                  </span>
                  <button
                    onClick={() => removeMistake(mistake.questionId)}
                    className="p-1 rounded-lg transition-colors hover:opacity-70"
                    style={{ color: 'oklch(0.55 0.02 265)' }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <p className="text-sm font-body font-semibold text-foreground mb-2">{mistake.questionText}</p>
                <div className="space-y-1 mb-3">
                  <div className="flex items-start gap-2">
                    <span className="text-xs font-body shrink-0" style={{ color: 'oklch(0.72 0.22 30)' }}>✗ Your answer:</span>
                    <span className="text-xs font-body text-foreground">{mistake.userAnswer}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-xs font-body shrink-0" style={{ color: 'oklch(0.65 0.2 145)' }}>✓ Correct:</span>
                    <span className="text-xs font-body text-foreground">{mistake.correctAnswer}</span>
                  </div>
                </div>
                <div className="p-2 rounded-lg mb-3" style={{ background: 'oklch(0.13 0.018 265)' }}>
                  <p className="text-xs font-body text-foreground leading-relaxed">{mistake.explanation}</p>
                </div>
                <button
                  onClick={() => handleRetry(mistake)}
                  className="flex items-center gap-2 text-xs font-arena font-bold px-3 py-2 rounded-lg transition-all hover:scale-105"
                  style={{ background: 'oklch(0.78 0.18 85 / 0.15)', color: 'oklch(0.78 0.18 85)', border: '1px solid oklch(0.78 0.18 85 / 0.3)' }}
                >
                  <RotateCcw size={12} />
                  RETRY THIS QUESTION
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
