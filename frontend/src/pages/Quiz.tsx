import { useState } from 'react';
import { useRouter } from '@tanstack/react-router';
import { ArrowLeft, CheckCircle, XCircle, Zap } from 'lucide-react';
import { getChapterById } from '../lib/gameData';
import { useGameState } from '../hooks/useGameState';
import { MistakeEntry } from '../lib/gameStore';

interface QuizProps {
  chapterId: string;
}

type QuizPhase = 'answering' | 'results';

export default function Quiz({ chapterId }: QuizProps) {
  const router = useRouter();
  const { state, addXP, addMistake } = useGameState();
  const chapter = getChapterById(chapterId);

  const [phase, setPhase] = useState<QuizPhase>('answering');
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [shortAnswers, setShortAnswers] = useState<Record<string, string>>({});
  const [longAnswer, setLongAnswer] = useState('');
  const [xpEarned, setXpEarned] = useState(0);

  if (!chapter) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted-foreground">Chapter not found</p>
        <button onClick={() => router.navigate({ to: '/' })} className="mt-4 text-gold underline">Go Home</button>
      </div>
    );
  }

  const handleSubmit = () => {
    let earned = 0;
    chapter.quiz.mcqs.forEach((mcq) => {
      const userAnswer = mcqAnswers[mcq.id];
      if (userAnswer === mcq.correctIndex) {
        earned += 50;
      } else if (userAnswer !== undefined) {
        const mistake: MistakeEntry = {
          id: `${Date.now()}-${mcq.id}`,
          chapterId,
          chapterName: chapter.name,
          questionId: mcq.id,
          questionText: mcq.question,
          userAnswer: mcq.options[userAnswer] ?? 'Not answered',
          correctAnswer: mcq.options[mcq.correctIndex],
          explanation: mcq.explanation,
          timestamp: Date.now(),
        };
        addMistake(mistake);
      }
    });
    if (earned > 0) addXP(earned);
    setXpEarned(earned);
    setPhase('results');
  };

  if (phase === 'results') {
    return (
      <div className="min-h-screen" style={{ background: 'oklch(0.12 0.015 265)' }}>
        <div className="sticky top-0 z-10 px-4 py-3 border-b border-arena-border flex items-center gap-3"
          style={{ background: 'oklch(0.13 0.018 265 / 0.95)', backdropFilter: 'blur(8px)' }}>
          <button onClick={() => router.history.back()} className="p-2 rounded-lg border border-arena-border" style={{ background: 'oklch(0.18 0.02 265)' }}>
            <ArrowLeft size={16} className="text-foreground" />
          </button>
          <h1 className="font-arena font-bold text-sm text-gold">QUIZ RESULTS</h1>
        </div>
        <div className="px-4 py-4 max-w-lg mx-auto space-y-4">
          <div className="rounded-xl p-6 text-center border"
            style={{ background: 'oklch(0.78 0.18 85 / 0.1)', borderColor: 'oklch(0.78 0.18 85 / 0.4)' }}>
            <div className="font-arena font-black text-4xl text-gold">+{xpEarned} XP</div>
            <p className="font-body text-sm mt-2" style={{ color: 'oklch(0.65 0.08 85)' }}>
              {xpEarned >= 250 ? '🔥 LEGENDARY PERFORMANCE!' : xpEarned >= 150 ? '⚡ GREAT JOB!' : '💪 KEEP GRINDING!'}
            </p>
          </div>

          <h2 className="font-arena font-bold text-sm text-gold uppercase tracking-wider">MCQ Results</h2>
          {chapter.quiz.mcqs.map((mcq) => {
            const userAnswer = mcqAnswers[mcq.id];
            const isCorrect = userAnswer === mcq.correctIndex;
            const answered = userAnswer !== undefined;
            return (
              <div key={mcq.id} className="rounded-xl p-4 border"
                style={{
                  background: 'oklch(0.16 0.02 265)',
                  borderColor: !answered ? 'oklch(0.28 0.03 265)' : isCorrect ? 'oklch(0.65 0.2 145 / 0.5)' : 'oklch(0.62 0.25 25 / 0.5)',
                }}>
                <div className="flex items-start gap-2 mb-2">
                  {!answered ? (
                    <div className="w-5 h-5 rounded-full border-2 border-muted shrink-0 mt-0.5" />
                  ) : isCorrect ? (
                    <CheckCircle size={18} style={{ color: 'oklch(0.65 0.2 145)', flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <XCircle size={18} style={{ color: 'oklch(0.72 0.22 30)', flexShrink: 0, marginTop: 2 }} />
                  )}
                  <p className="text-sm font-body text-foreground">{mcq.question}</p>
                </div>
                {answered && !isCorrect && (
                  <div className="mt-2 p-2 rounded-lg" style={{ background: 'oklch(0.62 0.25 25 / 0.1)' }}>
                    <p className="text-xs font-body" style={{ color: 'oklch(0.72 0.22 30)' }}>
                      Your answer: {mcq.options[userAnswer]}
                    </p>
                    <p className="text-xs font-body mt-1" style={{ color: 'oklch(0.65 0.2 145)' }}>
                      Correct: {mcq.options[mcq.correctIndex]}
                    </p>
                    <p className="text-xs font-body mt-1 text-foreground">{mcq.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => router.navigate({ to: `/chapter/${chapterId}` })}
              className="rounded-xl p-3 border font-arena font-bold text-sm"
              style={{ borderColor: 'oklch(0.28 0.03 265)', color: 'oklch(0.65 0.02 265)' }}
            >
              ← Back to Chapter
            </button>
            <button
              onClick={() => router.navigate({ to: '/mistakes' })}
              className="rounded-xl p-3 font-arena font-bold text-sm"
              style={{ background: 'oklch(0.62 0.25 25 / 0.2)', color: 'oklch(0.72 0.22 30)', border: '1px solid oklch(0.62 0.25 25 / 0.4)' }}
            >
              View Mistakes
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.12 0.015 265)' }}>
      <div className="sticky top-0 z-10 px-4 py-3 border-b border-arena-border flex items-center gap-3"
        style={{ background: 'oklch(0.13 0.018 265 / 0.95)', backdropFilter: 'blur(8px)' }}>
        <button onClick={() => router.history.back()} className="p-2 rounded-lg border border-arena-border" style={{ background: 'oklch(0.18 0.02 265)' }}>
          <ArrowLeft size={16} className="text-foreground" />
        </button>
        <div>
          <p className="text-xs font-body uppercase tracking-widest text-gold">Quiz Arena</p>
          <h1 className="font-arena font-bold text-sm text-foreground truncate">{chapter.name}</h1>
        </div>
      </div>

      <div className="px-4 py-4 max-w-lg mx-auto space-y-4">
        <div className="rounded-xl p-3 border text-center"
          style={{ background: 'oklch(0.78 0.18 85 / 0.08)', borderColor: 'oklch(0.78 0.18 85 / 0.3)' }}>
          <p className="font-body text-sm text-gold">
            <Zap size={14} className="inline mr-1" />
            5 MCQs · 2 Short Answers · 1 Long Answer · Max +350 XP
          </p>
        </div>

        {/* MCQs */}
        <h2 className="font-arena font-bold text-sm text-gold uppercase tracking-wider">⚡ MCQ ROUND</h2>
        {chapter.quiz.mcqs.map((mcq, qIdx) => (
          <div key={mcq.id} className="rounded-xl p-4 border" style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}>
            <p className="font-body font-semibold text-sm text-foreground mb-3">
              Q{qIdx + 1}: {mcq.question}
            </p>
            <div className="space-y-2">
              {mcq.options.map((option, optIdx) => (
                <button
                  key={optIdx}
                  onClick={() => setMcqAnswers(prev => ({ ...prev, [mcq.id]: optIdx }))}
                  className="w-full text-left p-3 rounded-lg border text-sm font-body transition-all duration-150"
                  style={{
                    background: mcqAnswers[mcq.id] === optIdx ? 'oklch(0.78 0.18 85 / 0.2)' : 'oklch(0.13 0.018 265)',
                    borderColor: mcqAnswers[mcq.id] === optIdx ? 'oklch(0.78 0.18 85)' : 'oklch(0.25 0.03 265)',
                    color: mcqAnswers[mcq.id] === optIdx ? 'oklch(0.88 0.12 85)' : 'oklch(0.8 0.01 265)',
                  }}
                >
                  <span className="font-arena font-bold mr-2" style={{ color: 'oklch(0.55 0.02 265)' }}>
                    {String.fromCharCode(65 + optIdx)}.
                  </span>
                  {option}
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Short Answers */}
        <h2 className="font-arena font-bold text-sm text-gold uppercase tracking-wider">📝 SHORT ANSWER ROUND</h2>
        {chapter.quiz.shortAnswers.map((q, idx) => (
          <div key={q.id} className="rounded-xl p-4 border" style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}>
            <p className="font-body font-semibold text-sm text-foreground mb-3">
              SA{idx + 1}: {q.question}
            </p>
            <textarea
              value={shortAnswers[q.id] ?? ''}
              onChange={(e) => setShortAnswers(prev => ({ ...prev, [q.id]: e.target.value }))}
              placeholder="Write your answer here..."
              rows={3}
              className="w-full rounded-lg p-3 text-sm font-body resize-none border outline-none focus:ring-1"
              style={{
                background: 'oklch(0.13 0.018 265)',
                borderColor: 'oklch(0.28 0.03 265)',
                color: 'oklch(0.9 0.01 265)',
              }}
            />
            <details className="mt-2">
              <summary className="text-xs font-arena font-bold cursor-pointer" style={{ color: 'oklch(0.65 0.2 145)' }}>
                💡 View Sample Answer
              </summary>
              <div className="mt-2 p-2 rounded-lg text-xs font-body text-foreground leading-relaxed"
                style={{ background: 'oklch(0.65 0.2 145 / 0.08)', border: '1px solid oklch(0.65 0.2 145 / 0.2)' }}>
                {q.sampleAnswer}
              </div>
            </details>
          </div>
        ))}

        {/* Long Answer */}
        <h2 className="font-arena font-bold text-sm text-gold uppercase tracking-wider">📜 LONG ANSWER BOSS</h2>
        <div className="rounded-xl p-4 border" style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.62 0.25 25 / 0.4)' }}>
          <p className="font-body font-semibold text-sm text-foreground mb-3">
            LA: {chapter.quiz.longAnswer.question}
          </p>
          <textarea
            value={longAnswer}
            onChange={(e) => setLongAnswer(e.target.value)}
            placeholder="Write your detailed answer here..."
            rows={6}
            className="w-full rounded-lg p-3 text-sm font-body resize-none border outline-none"
            style={{
              background: 'oklch(0.13 0.018 265)',
              borderColor: 'oklch(0.28 0.03 265)',
              color: 'oklch(0.9 0.01 265)',
            }}
          />
          <details className="mt-2">
            <summary className="text-xs font-arena font-bold cursor-pointer" style={{ color: 'oklch(0.65 0.2 145)' }}>
              💡 View Sample Answer
            </summary>
            <div className="mt-2 p-2 rounded-lg text-xs font-body text-foreground leading-relaxed whitespace-pre-line"
              style={{ background: 'oklch(0.65 0.2 145 / 0.08)', border: '1px solid oklch(0.65 0.2 145 / 0.2)' }}>
              {chapter.quiz.longAnswer.sampleAnswer}
            </div>
          </details>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full rounded-xl p-4 font-arena font-black text-base transition-all duration-200 hover:scale-105 active:scale-95"
          style={{
            background: 'linear-gradient(135deg, oklch(0.68 0.2 65), oklch(0.78 0.18 85))',
            color: 'oklch(0.1 0.01 265)',
            boxShadow: '0 0 20px oklch(0.78 0.18 85 / 0.4)',
          }}
        >
          ⚔️ SUBMIT & SEE RESULTS
        </button>
      </div>
    </div>
  );
}
