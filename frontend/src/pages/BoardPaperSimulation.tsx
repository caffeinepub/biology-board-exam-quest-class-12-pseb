import { useState, useEffect, useRef } from 'react';
import { useRouter } from '@tanstack/react-router';
import { ArrowLeft, Clock, CheckCircle } from 'lucide-react';
import { CHAPTERS, KINGDOMS } from '../lib/gameData';

const EXAM_DURATION = 3 * 60 * 60; // 3 hours in seconds

interface MockQuestion {
  id: string;
  type: 'mcq' | 'short' | 'long';
  marks: number;
  chapterId: string;
  chapterName: string;
  kingdomName: string;
  question: string;
  options?: string[];
  correctIndex?: number;
  correctAnswer: string;
  explanation: string;
}

function buildMockPaper(): MockQuestion[] {
  const questions: MockQuestion[] = [];

  // 1 long answer (5 marks) from each kingdom
  KINGDOMS.forEach((kingdom) => {
    const kingdomChapters = CHAPTERS.filter((c) => c.kingdomId === kingdom.id);
    if (kingdomChapters.length === 0) return;
    const chapter = kingdomChapters[0];
    const la = chapter.quiz.longAnswer;
    questions.push({
      id: `long-${kingdom.id}`,
      type: 'long',
      marks: 5,
      chapterId: chapter.id,
      chapterName: chapter.name,
      kingdomName: kingdom.name,
      question: la.question,
      correctAnswer: la.sampleAnswer,
      explanation: la.explanation,
    });
  });

  // 4 short answer questions (3 marks each) — one from each kingdom
  KINGDOMS.forEach((kingdom) => {
    const kingdomChapters = CHAPTERS.filter((c) => c.kingdomId === kingdom.id);
    if (kingdomChapters.length === 0) return;
    const chapter = kingdomChapters[Math.min(1, kingdomChapters.length - 1)];
    const sa = chapter.quiz.shortAnswers[0];
    if (!sa) return;
    questions.push({
      id: `short-${kingdom.id}`,
      type: 'short',
      marks: 3,
      chapterId: chapter.id,
      chapterName: chapter.name,
      kingdomName: kingdom.name,
      question: sa.question,
      correctAnswer: sa.sampleAnswer,
      explanation: sa.explanation,
    });
  });

  // 4 MCQs (1 mark each) — one from each kingdom
  KINGDOMS.forEach((kingdom) => {
    const kingdomChapters = CHAPTERS.filter((c) => c.kingdomId === kingdom.id);
    if (kingdomChapters.length === 0) return;
    const chapter = kingdomChapters[0];
    const mcq = chapter.quiz.mcqs[0];
    if (!mcq) return;
    questions.push({
      id: `mcq-${kingdom.id}`,
      type: 'mcq',
      marks: 1,
      chapterId: chapter.id,
      chapterName: chapter.name,
      kingdomName: kingdom.name,
      question: mcq.question,
      options: mcq.options,
      correctIndex: mcq.correctIndex,
      correctAnswer: mcq.options[mcq.correctIndex],
      explanation: mcq.explanation,
    });
  });

  return questions;
}

const MOCK_PAPER = buildMockPaper();
const TOTAL_MARKS = MOCK_PAPER.reduce((sum, q) => sum + q.marks, 0);

type Phase = 'intro' | 'exam' | 'results';

export default function BoardPaperSimulation() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>('intro');
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION);
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [results, setResults] = useState<{ scored: number; total: number; breakdown: { kingdom: string; scored: number; total: number }[] } | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (phase === 'exam' && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [phase]);

  const handleSubmit = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    let totalScored = 0;
    const kingdomMap: Record<string, { scored: number; total: number }> = {};

    MOCK_PAPER.forEach((q) => {
      if (!kingdomMap[q.kingdomName]) {
        kingdomMap[q.kingdomName] = { scored: 0, total: 0 };
      }
      kingdomMap[q.kingdomName].total += q.marks;

      const userAnswer = answers[q.id];
      if (q.type === 'mcq') {
        if (userAnswer === q.correctIndex) {
          totalScored += q.marks;
          kingdomMap[q.kingdomName].scored += q.marks;
        }
      } else {
        // For written answers, give partial credit if they wrote something
        const written = typeof userAnswer === 'string' ? userAnswer.trim() : '';
        if (written.length > 20) {
          const partial = Math.ceil(q.marks * 0.6);
          totalScored += partial;
          kingdomMap[q.kingdomName].scored += partial;
        }
      }
    });

    const breakdown = Object.entries(kingdomMap).map(([kingdom, data]) => ({
      kingdom,
      scored: data.scored,
      total: data.total,
    }));

    setResults({ scored: totalScored, total: TOTAL_MARKS, breakdown });
    setPhase('results');
  };

  const hours = Math.floor(timeLeft / 3600);
  const mins = Math.floor((timeLeft % 3600) / 60);
  const secs = timeLeft % 60;

  const timerColor =
    timeLeft < 600
      ? 'oklch(0.72 0.22 30)'
      : timeLeft < 1800
      ? 'oklch(0.78 0.18 85)'
      : 'oklch(0.65 0.2 145)';

  if (phase === 'intro') {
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
            <p className="text-xs font-body uppercase tracking-widest text-gold">Final Boss</p>
            <h1 className="font-arena font-bold text-sm text-foreground">Board Paper Simulation</h1>
          </div>
        </div>

        <div className="px-4 py-6 max-w-lg mx-auto space-y-5">
          <div
            className="rounded-2xl p-6 border text-center"
            style={{
              background: 'oklch(0.78 0.18 85 / 0.08)',
              borderColor: 'oklch(0.78 0.18 85 / 0.4)',
              boxShadow: '0 0 30px oklch(0.78 0.18 85 / 0.15)',
            }}
          >
            <div className="text-4xl mb-3">📝</div>
            <h2 className="font-arena font-black text-xl text-gold">BOARD PAPER SIMULATION</h2>
            <p className="font-body text-sm mt-2" style={{ color: 'oklch(0.65 0.08 85)' }}>
              Full mock exam — just like the real board paper!
            </p>
          </div>

          <div
            className="rounded-xl p-4 border space-y-3"
            style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}
          >
            <h3 className="font-arena font-bold text-sm text-gold uppercase tracking-wider">
              📋 Paper Structure
            </h3>
            {[
              { label: '4 Long Answer Questions', marks: '5 marks each = 20 marks', icon: '📜' },
              { label: '4 Short Answer Questions', marks: '3 marks each = 12 marks', icon: '📝' },
              { label: '4 MCQ Questions', marks: '1 mark each = 4 marks', icon: '⚡' },
              { label: 'Total', marks: `${TOTAL_MARKS} marks`, icon: '🏆' },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between p-2 rounded-lg"
                style={{ background: 'oklch(0.13 0.018 265)' }}>
                <span className="text-sm font-body text-foreground">
                  {item.icon} {item.label}
                </span>
                <span className="text-xs font-arena font-bold text-gold">{item.marks}</span>
              </div>
            ))}
          </div>

          <div
            className="rounded-xl p-4 border"
            style={{ background: 'oklch(0.62 0.25 25 / 0.08)', borderColor: 'oklch(0.62 0.25 25 / 0.3)' }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Clock size={16} style={{ color: 'oklch(0.72 0.22 30)' }} />
              <span className="font-arena font-bold text-sm" style={{ color: 'oklch(0.72 0.22 30)' }}>
                TIME LIMIT: 3 HOURS
              </span>
            </div>
            <p className="text-xs font-body text-foreground">
              The timer starts when you click BEGIN. Questions from all 4 kingdoms. Treat it like the real exam!
            </p>
          </div>

          <button
            onClick={() => setPhase('exam')}
            className="w-full rounded-xl p-4 font-arena font-black text-base transition-all hover:scale-105 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, oklch(0.62 0.25 25), oklch(0.72 0.22 30))',
              color: 'oklch(0.98 0.005 265)',
              boxShadow: '0 0 20px oklch(0.62 0.25 25 / 0.4)',
            }}
          >
            ⚔️ BEGIN BOARD PAPER
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'results' && results) {
    const percentage = Math.round((results.scored / results.total) * 100);
    const grade =
      percentage >= 90
        ? '🏆 TOPPER!'
        : percentage >= 75
        ? '⭐ DISTINCTION!'
        : percentage >= 60
        ? '✅ PASS!'
        : '💪 KEEP GRINDING!';

    return (
      <div className="min-h-screen" style={{ background: 'oklch(0.12 0.015 265)' }}>
        <div
          className="sticky top-0 z-10 px-4 py-3 border-b border-arena-border flex items-center gap-3"
          style={{ background: 'oklch(0.13 0.018 265 / 0.95)', backdropFilter: 'blur(8px)' }}
        >
          <h1 className="font-arena font-bold text-sm text-gold">EXAM RESULTS</h1>
        </div>

        <div className="px-4 py-4 max-w-lg mx-auto space-y-4">
          <div
            className="rounded-2xl p-6 border text-center"
            style={{
              background: 'oklch(0.78 0.18 85 / 0.1)',
              borderColor: 'oklch(0.78 0.18 85 / 0.4)',
            }}
          >
            <div className="font-arena font-black text-5xl text-gold">
              {results.scored}/{results.total}
            </div>
            <div className="font-arena font-bold text-2xl mt-1" style={{ color: 'oklch(0.88 0.15 85)' }}>
              {percentage}%
            </div>
            <p className="font-arena font-black text-lg mt-2 text-gold">{grade}</p>
          </div>

          <h2 className="font-arena font-bold text-sm text-gold uppercase tracking-wider">
            📊 Kingdom-wise Breakdown
          </h2>
          {results.breakdown.map((item) => {
            const pct = Math.round((item.scored / item.total) * 100);
            return (
              <div
                key={item.kingdom}
                className="rounded-xl p-4 border"
                style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-body font-semibold text-sm text-foreground">{item.kingdom}</span>
                  <span className="font-arena font-bold text-sm text-gold">
                    {item.scored}/{item.total}
                  </span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: 'oklch(0.22 0.025 265)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${pct}%`,
                      background:
                        pct >= 75
                          ? 'oklch(0.65 0.2 145)'
                          : pct >= 50
                          ? 'oklch(0.78 0.18 85)'
                          : 'oklch(0.62 0.25 25)',
                    }}
                  />
                </div>
                <p className="text-xs font-body mt-1" style={{ color: 'oklch(0.55 0.02 265)' }}>
                  {pct}%
                </p>
              </div>
            );
          })}

          <h2 className="font-arena font-bold text-sm text-gold uppercase tracking-wider">
            📝 Answer Key
          </h2>
          {MOCK_PAPER.map((q) => (
            <div
              key={q.id}
              className="rounded-xl p-4 border"
              style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="text-xs font-arena font-bold px-2 py-0.5 rounded-full"
                  style={{
                    background: 'oklch(0.78 0.18 85 / 0.15)',
                    color: 'oklch(0.78 0.18 85)',
                    border: '1px solid oklch(0.78 0.18 85 / 0.3)',
                  }}
                >
                  {q.marks}M
                </span>
                <span className="text-xs font-body" style={{ color: 'oklch(0.55 0.02 265)' }}>
                  {q.chapterName}
                </span>
              </div>
              <p className="text-sm font-body font-semibold text-foreground mb-2">{q.question}</p>
              <div
                className="p-2 rounded-lg"
                style={{ background: 'oklch(0.65 0.2 145 / 0.08)', border: '1px solid oklch(0.65 0.2 145 / 0.2)' }}
              >
                <p className="text-xs font-body" style={{ color: 'oklch(0.65 0.2 145)' }}>
                  Model Answer:
                </p>
                <p className="text-xs font-body text-foreground mt-1 whitespace-pre-line leading-relaxed">
                  {q.correctAnswer}
                </p>
              </div>
            </div>
          ))}

          <div className="grid grid-cols-2 gap-3 pb-4">
            <button
              onClick={() => router.navigate({ to: '/' })}
              className="rounded-xl p-3 font-arena font-bold text-sm border"
              style={{ borderColor: 'oklch(0.28 0.03 265)', color: 'oklch(0.65 0.02 265)' }}
            >
              ← Home
            </button>
            <button
              onClick={() => {
                setPhase('intro');
                setTimeLeft(EXAM_DURATION);
                setAnswers({});
                setResults(null);
              }}
              className="rounded-xl p-3 font-arena font-bold text-sm"
              style={{
                background: 'linear-gradient(135deg, oklch(0.68 0.2 65), oklch(0.78 0.18 85))',
                color: 'oklch(0.1 0.01 265)',
              }}
            >
              Retry Paper
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Exam phase
  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.12 0.015 265)' }}>
      {/* Sticky Timer */}
      <div
        className="sticky top-0 z-10 px-4 py-3 border-b border-arena-border flex items-center justify-between"
        style={{ background: 'oklch(0.13 0.018 265 / 0.97)', backdropFilter: 'blur(8px)' }}
      >
        <div>
          <p className="text-xs font-body uppercase tracking-widest text-gold">Board Paper</p>
          <h1 className="font-arena font-bold text-sm text-foreground">PSEB Class 12 Biology</h1>
        </div>
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-xl border"
          style={{
            background: 'oklch(0.16 0.02 265)',
            borderColor: `${timerColor} / 0.5`,
          }}
        >
          <Clock size={14} style={{ color: timerColor }} />
          <span className="font-arena font-black text-sm" style={{ color: timerColor }}>
            {String(hours).padStart(2, '0')}:{String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </span>
        </div>
      </div>

      <div className="px-4 py-4 max-w-lg mx-auto space-y-4">
        {/* Long Answer Section */}
        <div
          className="rounded-xl p-3 border"
          style={{ background: 'oklch(0.62 0.25 25 / 0.1)', borderColor: 'oklch(0.62 0.25 25 / 0.4)' }}
        >
          <p className="font-arena font-bold text-sm" style={{ color: 'oklch(0.82 0.18 30)' }}>
            SECTION A — Long Answer (5 marks each)
          </p>
        </div>
        {MOCK_PAPER.filter((q) => q.type === 'long').map((q, idx) => (
          <div
            key={q.id}
            className="rounded-xl p-4 border"
            style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span
                className="text-xs font-arena font-bold px-2 py-0.5 rounded-full"
                style={{
                  background: 'oklch(0.62 0.25 25 / 0.2)',
                  color: 'oklch(0.82 0.18 30)',
                  border: '1px solid oklch(0.62 0.25 25 / 0.4)',
                }}
              >
                Q{idx + 1} · 5 Marks
              </span>
              <span className="text-xs font-body" style={{ color: 'oklch(0.55 0.02 265)' }}>
                {q.kingdomName}
              </span>
            </div>
            <p className="text-sm font-body font-semibold text-foreground mb-3">{q.question}</p>
            <textarea
              value={(answers[q.id] as string) ?? ''}
              onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
              placeholder="Write your detailed answer here..."
              rows={6}
              className="w-full rounded-lg p-3 text-sm font-body border outline-none resize-none"
              style={{
                background: 'oklch(0.13 0.018 265)',
                borderColor: 'oklch(0.28 0.03 265)',
                color: 'oklch(0.9 0.01 265)',
              }}
            />
          </div>
        ))}

        {/* Short Answer Section */}
        <div
          className="rounded-xl p-3 border"
          style={{ background: 'oklch(0.78 0.18 85 / 0.08)', borderColor: 'oklch(0.78 0.18 85 / 0.3)' }}
        >
          <p className="font-arena font-bold text-sm text-gold">
            SECTION B — Short Answer (3 marks each)
          </p>
        </div>
        {MOCK_PAPER.filter((q) => q.type === 'short').map((q, idx) => (
          <div
            key={q.id}
            className="rounded-xl p-4 border"
            style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span
                className="text-xs font-arena font-bold px-2 py-0.5 rounded-full"
                style={{
                  background: 'oklch(0.78 0.18 85 / 0.15)',
                  color: 'oklch(0.78 0.18 85)',
                  border: '1px solid oklch(0.78 0.18 85 / 0.3)',
                }}
              >
                Q{idx + 5} · 3 Marks
              </span>
              <span className="text-xs font-body" style={{ color: 'oklch(0.55 0.02 265)' }}>
                {q.kingdomName}
              </span>
            </div>
            <p className="text-sm font-body font-semibold text-foreground mb-3">{q.question}</p>
            <textarea
              value={(answers[q.id] as string) ?? ''}
              onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
              placeholder="Write your answer here..."
              rows={3}
              className="w-full rounded-lg p-3 text-sm font-body border outline-none resize-none"
              style={{
                background: 'oklch(0.13 0.018 265)',
                borderColor: 'oklch(0.28 0.03 265)',
                color: 'oklch(0.9 0.01 265)',
              }}
            />
          </div>
        ))}

        {/* MCQ Section */}
        <div
          className="rounded-xl p-3 border"
          style={{ background: 'oklch(0.65 0.2 145 / 0.08)', borderColor: 'oklch(0.65 0.2 145 / 0.3)' }}
        >
          <p className="font-arena font-bold text-sm" style={{ color: 'oklch(0.65 0.2 145)' }}>
            SECTION C — MCQ (1 mark each)
          </p>
        </div>
        {MOCK_PAPER.filter((q) => q.type === 'mcq').map((q, idx) => (
          <div
            key={q.id}
            className="rounded-xl p-4 border"
            style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span
                className="text-xs font-arena font-bold px-2 py-0.5 rounded-full"
                style={{
                  background: 'oklch(0.65 0.2 145 / 0.15)',
                  color: 'oklch(0.65 0.2 145)',
                  border: '1px solid oklch(0.65 0.2 145 / 0.3)',
                }}
              >
                Q{idx + 9} · 1 Mark
              </span>
              <span className="text-xs font-body" style={{ color: 'oklch(0.55 0.02 265)' }}>
                {q.kingdomName}
              </span>
            </div>
            <p className="text-sm font-body font-semibold text-foreground mb-3">{q.question}</p>
            <div className="space-y-2">
              {q.options?.map((option, optIdx) => (
                <button
                  key={optIdx}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                  className="w-full text-left p-3 rounded-lg border text-sm font-body transition-all duration-150"
                  style={{
                    background:
                      answers[q.id] === optIdx
                        ? 'oklch(0.78 0.18 85 / 0.2)'
                        : 'oklch(0.13 0.018 265)',
                    borderColor:
                      answers[q.id] === optIdx
                        ? 'oklch(0.78 0.18 85)'
                        : 'oklch(0.25 0.03 265)',
                    color:
                      answers[q.id] === optIdx
                        ? 'oklch(0.88 0.12 85)'
                        : 'oklch(0.8 0.01 265)',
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

        {/* Submit */}
        <button
          onClick={handleSubmit}
          className="w-full rounded-xl p-4 font-arena font-black text-base transition-all hover:scale-105 active:scale-95 mb-4"
          style={{
            background: 'linear-gradient(135deg, oklch(0.62 0.25 25), oklch(0.72 0.22 30))',
            color: 'oklch(0.98 0.005 265)',
            boxShadow: '0 0 20px oklch(0.62 0.25 25 / 0.4)',
          }}
        >
          📝 SUBMIT PAPER
        </button>
      </div>
    </div>
  );
}
