import { useRouter } from '@tanstack/react-router';
import { ArrowLeft, Flame, BookOpen } from 'lucide-react';
import { CHAPTERS, KINGDOMS } from '../lib/gameData';

const HOT_TOPICS = [
  { chapter: 'Sexual Reproduction in Flowering Plants', topic: 'Double Fertilization', marks: '5 marks', probability: 5 },
  { chapter: 'Human Reproduction', topic: 'Spermatogenesis', marks: '5 marks', probability: 5 },
  { chapter: 'Human Reproduction', topic: 'Menstrual Cycle', marks: '5 marks', probability: 5 },
  { chapter: 'Molecular Basis of Inheritance', topic: 'DNA Replication', marks: '5 marks', probability: 5 },
  { chapter: 'Molecular Basis of Inheritance', topic: 'Watson-Crick DNA Model', marks: '3 marks', probability: 5 },
  { chapter: 'Principles of Inheritance', topic: 'Dihybrid Cross', marks: '5 marks', probability: 5 },
  { chapter: 'Biotechnology: Principles', topic: 'Recombinant DNA Technology', marks: '5 marks', probability: 4 },
  { chapter: 'Biotechnology Applications', topic: 'Bt Crops & Mechanism', marks: '3 marks', probability: 4 },
  { chapter: 'Ecosystem', topic: 'Energy Flow & 10% Law', marks: '5 marks', probability: 4 },
  { chapter: 'Biodiversity', topic: 'Conservation Methods', marks: '5 marks', probability: 3 },
];

const HIGH_WEIGHTAGE_DIAGRAMS = [
  { chapter: 'Sexual Reproduction in Flowering Plants', diagrams: ['T.S. of Anther', 'Embryo Sac (7-celled)', 'Double Fertilization'] },
  { chapter: 'Human Reproduction', diagrams: ['Spermatogenesis Diagram', 'Structure of Sperm', 'Menstrual Cycle Graph'] },
  { chapter: 'Molecular Basis of Inheritance', diagrams: ['DNA Double Helix (Watson-Crick)', 'DNA Replication Fork', 'Central Dogma'] },
  { chapter: 'Principles of Inheritance', diagrams: ['Dihybrid Cross (4x4 Punnett Square)', 'Sex-linked Inheritance (Haemophilia)'] },
  { chapter: 'Biotechnology: Principles', diagrams: ['Recombinant DNA Technology Flowchart', 'PCR Steps'] },
  { chapter: 'Ecosystem', diagrams: ['Energy Pyramid (10% law)', 'Carbon Cycle', 'Nitrogen Cycle'] },
];

const ANSWER_TEMPLATES = [
  {
    question: 'Explain double fertilization with diagram.',
    template: '1. Define (1 line) → 2. Pollen tube entry → 3. Syngamy (egg + male gamete → zygote 2n) → 4. Triple fusion (polar nuclei + male gamete → PEN 3n) → 5. Significance → 6. Labelled diagram of embryo sac',
  },
  {
    question: 'Describe spermatogenesis with diagram.',
    template: '1. Define (1 line) → 2. Location (seminiferous tubules) → 3. Spermatogonia → Primary spermatocyte (mitosis) → 4. Meiosis I → Secondary spermatocytes → 5. Meiosis II → Spermatids → 6. Spermiogenesis → Spermatozoa → 7. Labelled diagram',
  },
  {
    question: 'Explain DNA replication with diagram.',
    template: '1. Semi-conservative (Meselson-Stahl) → 2. Enzymes: Helicase, DNA pol III, Ligase → 3. Origin of replication → 4. Leading strand (continuous) → 5. Lagging strand (Okazaki fragments) → 6. Replication fork diagram',
  },
];

export default function BoardExamPrediction() {
  const router = useRouter();

  const sortedChapters = [...CHAPTERS].sort((a, b) => b.bossProbability - a.bossProbability);

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.12 0.015 265)' }}>
      <div className="sticky top-0 z-10 px-4 py-3 border-b border-arena-border flex items-center gap-3"
        style={{ background: 'oklch(0.13 0.018 265 / 0.95)', backdropFilter: 'blur(8px)' }}>
        <button onClick={() => router.history.back()} className="p-2 rounded-lg border border-arena-border" style={{ background: 'oklch(0.18 0.02 265)' }}>
          <ArrowLeft size={16} className="text-foreground" />
        </button>
        <div>
          <p className="text-xs font-body uppercase tracking-widest" style={{ color: 'oklch(0.72 0.22 30)' }}>Special Mode</p>
          <h1 className="font-arena font-black text-base" style={{ color: 'oklch(0.88 0.18 30)' }}>🔥 BOARD EXAM PREDICTION</h1>
        </div>
      </div>

      <div className="px-4 py-4 max-w-lg mx-auto space-y-5">
        {/* Hot Topics */}
        <div>
          <h2 className="font-arena font-bold text-sm uppercase tracking-wider mb-3" style={{ color: 'oklch(0.72 0.22 30)' }}>
            🔥 HOT TOPICS (Most Repeated)
          </h2>
          <div className="space-y-2">
            {HOT_TOPICS.map((item, idx) => (
              <div key={idx} className="rounded-xl p-3 border flex items-center justify-between gap-3"
                style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-body" style={{ color: 'oklch(0.55 0.02 265)' }}>{item.chapter}</p>
                  <p className="text-sm font-body font-semibold text-foreground">{item.topic}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-body px-2 py-0.5 rounded-full"
                    style={{ background: 'oklch(0.78 0.18 85 / 0.15)', color: 'oklch(0.78 0.18 85)', border: '1px solid oklch(0.78 0.18 85 / 0.3)' }}>
                    {item.marks}
                  </span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: item.probability }).map((_, i) => (
                      <Flame key={i} size={10} style={{ color: 'oklch(0.72 0.22 30)' }} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* High Weightage Diagrams */}
        <div>
          <h2 className="font-arena font-bold text-sm uppercase tracking-wider mb-3 text-gold">
            📐 HIGH-WEIGHTAGE DIAGRAMS
          </h2>
          <div className="space-y-3">
            {HIGH_WEIGHTAGE_DIAGRAMS.map((item, idx) => (
              <div key={idx} className="rounded-xl p-3 border" style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}>
                <p className="text-xs font-arena font-bold text-gold mb-2">{item.chapter}</p>
                <div className="flex flex-wrap gap-1">
                  {item.diagrams.map((d) => (
                    <span key={d} className="text-xs font-body px-2 py-1 rounded-lg"
                      style={{ background: 'oklch(0.78 0.18 85 / 0.1)', color: 'oklch(0.78 0.18 85)', border: '1px solid oklch(0.78 0.18 85 / 0.2)' }}>
                      📐 {d}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Answer Format Templates */}
        <div>
          <h2 className="font-arena font-bold text-sm uppercase tracking-wider mb-3" style={{ color: 'oklch(0.65 0.2 145)' }}>
            ✅ PERFECT ANSWER FORMATS
          </h2>
          <div className="space-y-3">
            {ANSWER_TEMPLATES.map((item, idx) => (
              <div key={idx} className="rounded-xl p-4 border"
                style={{ background: 'oklch(0.65 0.2 145 / 0.06)', borderColor: 'oklch(0.65 0.2 145 / 0.3)' }}>
                <p className="text-sm font-body font-semibold text-foreground mb-2">Q: {item.question}</p>
                <p className="text-xs font-body leading-relaxed" style={{ color: 'oklch(0.65 0.2 145)' }}>
                  {item.template}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Chapters by Priority */}
        <div>
          <h2 className="font-arena font-bold text-sm uppercase tracking-wider mb-3" style={{ color: 'oklch(0.72 0.22 30)' }}>
            📊 CHAPTERS BY EXAM PRIORITY
          </h2>
          <div className="space-y-2">
            {sortedChapters.map((chapter) => {
              const kingdom = KINGDOMS.find(k => k.id === chapter.kingdomId);
              return (
                <button
                  key={chapter.id}
                  onClick={() => router.navigate({ to: `/chapter/${chapter.id}` })}
                  className="w-full rounded-xl p-3 border text-left flex items-center justify-between gap-3 transition-all hover:scale-[1.01]"
                  style={{ background: 'oklch(0.16 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-body" style={{ color: 'oklch(0.55 0.02 265)' }}>{kingdom?.emoji} {kingdom?.name}</p>
                    <p className="text-sm font-body font-semibold text-foreground truncate">{chapter.name}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {Array.from({ length: chapter.bossProbability }).map((_, i) => (
                      <Flame key={i} size={12} style={{ color: 'oklch(0.72 0.22 30)' }} />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Night Before Mode Link */}
        <button
          onClick={() => router.navigate({ to: '/night-before' })}
          className="w-full rounded-xl p-4 font-arena font-bold text-sm transition-all hover:scale-105 active:scale-95"
          style={{
            background: 'linear-gradient(135deg, oklch(0.18 0.04 265), oklch(0.15 0.03 280))',
            color: 'oklch(0.85 0.12 265)',
            border: '1px solid oklch(0.55 0.22 265 / 0.5)',
          }}
        >
          ⚡ SWITCH TO NIGHT BEFORE EXAM MODE
        </button>
      </div>
    </div>
  );
}
