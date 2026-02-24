import { useRouter } from '@tanstack/react-router';
import { ArrowLeft, Moon, Zap } from 'lucide-react';
import { CHAPTERS } from '../lib/gameData';

const HIGH_PROB_CHAPTERS = CHAPTERS.filter(c => c.bossProbability >= 4);

const KEY_DEFINITIONS = [
  { term: 'Double Fertilization', def: 'Syngamy (egg + male gamete → zygote 2n) + Triple fusion (polar nuclei + male gamete → PEN 3n). Unique to angiosperms.' },
  { term: 'Spermiogenesis', def: 'Transformation of spermatids into mature spermatozoa. Morphological change, no cell division.' },
  { term: 'Semi-conservative Replication', def: 'Each new DNA has one old + one new strand. Proved by Meselson-Stahl experiment (1958).' },
  { term: 'Restriction Enzymes', def: 'Molecular scissors that cut DNA at specific palindromic sequences. E.g., EcoRI cuts at GAATTC.' },
  { term: 'Bt Toxin', def: 'Cry protein from Bacillus thuringiensis. Activated in alkaline insect gut → pore formation → insect death.' },
  { term: '10% Law', def: 'Lindeman (1942): Only 10% energy transferred to next trophic level. 90% lost as heat/respiration.' },
  { term: 'Biodiversity Hotspot', def: 'Region with high endemism (1500+ endemic plants) + high threat (70%+ habitat lost). 34 globally; India has 4.' },
  { term: 'Corpus Luteum', def: 'Ruptured Graafian follicle after ovulation. Secretes progesterone to maintain pregnancy.' },
];

const DIAGRAMS_TO_MEMORIZE = [
  'T.S. of Anther (4 layers: epidermis, endothecium, middle layers, tapetum)',
  'Embryo Sac: 7 cells, 8 nuclei (3 antipodals + 2 synergids + 1 egg + 1 central cell with 2 polar nuclei)',
  'Spermatogenesis: Spermatogonia → Primary spermatocyte → Secondary spermatocytes → Spermatids → Spermatozoa',
  'Structure of Sperm: Head (acrosome + nucleus) + Middle piece (mitochondria) + Tail (flagellum)',
  'DNA Double Helix: antiparallel, A=T (2H bonds), G=C (3H bonds), 3.4nm pitch, 10 bp/turn',
  'DNA Replication Fork: helicase, leading strand, lagging strand, Okazaki fragments, DNA ligase',
  'Recombinant DNA Technology: Isolation → Cutting → Ligation → Transformation → Selection → Expression',
  'Energy Pyramid: 1000J → 100J → 10J → 1J (10% law)',
  'Carbon Cycle: Photosynthesis ↔ Respiration ↔ Decomposition ↔ Combustion',
  'Dihybrid Cross: 4x4 Punnett square → 9:3:3:1 ratio',
];

export default function NightBeforeExam() {
  const router = useRouter();

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.10 0.012 265)' }}>
      <div className="sticky top-0 z-10 px-4 py-3 border-b border-arena-border flex items-center gap-3"
        style={{ background: 'oklch(0.11 0.015 265 / 0.97)', backdropFilter: 'blur(8px)' }}>
        <button onClick={() => router.history.back()} className="p-2 rounded-lg border border-arena-border" style={{ background: 'oklch(0.16 0.02 265)' }}>
          <ArrowLeft size={16} className="text-foreground" />
        </button>
        <div>
          <p className="text-xs font-body uppercase tracking-widest" style={{ color: 'oklch(0.72 0.18 265)' }}>Emergency Mode</p>
          <h1 className="font-arena font-black text-base" style={{ color: 'oklch(0.85 0.12 265)' }}>
            <Moon size={14} className="inline mr-1" />
            NIGHT BEFORE EXAM
          </h1>
        </div>
      </div>

      <div className="px-4 py-4 max-w-lg mx-auto space-y-5">
        {/* Warning Banner */}
        <div className="rounded-xl p-3 border text-center"
          style={{ background: 'oklch(0.62 0.25 25 / 0.15)', borderColor: 'oklch(0.62 0.25 25 / 0.5)' }}>
          <p className="font-arena font-bold text-sm" style={{ color: 'oklch(0.82 0.18 30)' }}>
            ⚡ ULTRA-FAST REVISION MODE ACTIVATED
          </p>
          <p className="text-xs font-body mt-1" style={{ color: 'oklch(0.65 0.1 30)' }}>
            Only high-probability content. No fluff. Just score!
          </p>
        </div>

        {/* Ultra Short Notes */}
        <div>
          <h2 className="font-arena font-bold text-sm uppercase tracking-wider mb-3" style={{ color: 'oklch(0.72 0.18 265)' }}>
            ⚡ ULTRA-SHORT NOTES (High Probability Only)
          </h2>
          <div className="space-y-3">
            {HIGH_PROB_CHAPTERS.map((chapter) => (
              <div key={chapter.id} className="rounded-xl p-3 border"
                style={{ background: 'oklch(0.15 0.02 265)', borderColor: 'oklch(0.28 0.03 265)' }}>
                <p className="font-arena font-bold text-xs text-gold mb-2">{chapter.name}</p>
                <div className="space-y-1">
                  {chapter.rapidRevision.cheatSheet.slice(0, 5).map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-xs shrink-0 mt-0.5" style={{ color: 'oklch(0.72 0.18 265)' }}>•</span>
                      <p className="text-xs font-body text-foreground leading-relaxed">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Diagrams to Memorize */}
        <div>
          <h2 className="font-arena font-bold text-sm uppercase tracking-wider mb-3 text-gold">
            📐 DIAGRAMS TO MEMORIZE NOW
          </h2>
          <div className="space-y-2">
            {DIAGRAMS_TO_MEMORIZE.map((diagram, idx) => (
              <div key={idx} className="flex items-start gap-2 p-2 rounded-lg"
                style={{ background: 'oklch(0.78 0.18 85 / 0.06)', border: '1px solid oklch(0.78 0.18 85 / 0.15)' }}>
                <span className="font-arena font-bold text-xs shrink-0 text-gold">{idx + 1}.</span>
                <p className="text-xs font-body text-foreground">{diagram}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Key Definitions */}
        <div>
          <h2 className="font-arena font-bold text-sm uppercase tracking-wider mb-3" style={{ color: 'oklch(0.65 0.2 145)' }}>
            📖 KEY DEFINITIONS
          </h2>
          <div className="space-y-2">
            {KEY_DEFINITIONS.map((item, idx) => (
              <div key={idx} className="rounded-xl p-3 border"
                style={{ background: 'oklch(0.65 0.2 145 / 0.06)', borderColor: 'oklch(0.65 0.2 145 / 0.25)' }}>
                <p className="font-arena font-bold text-xs mb-1" style={{ color: 'oklch(0.65 0.2 145)' }}>
                  {item.term}
                </p>
                <p className="text-xs font-body text-foreground leading-relaxed">{item.def}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => router.navigate({ to: '/prediction' })}
            className="rounded-xl p-3 font-arena font-bold text-xs transition-all hover:scale-105"
            style={{ background: 'oklch(0.62 0.25 25 / 0.2)', color: 'oklch(0.82 0.18 30)', border: '1px solid oklch(0.62 0.25 25 / 0.4)' }}
          >
            🔥 Prediction Mode
          </button>
          <button
            onClick={() => router.navigate({ to: '/board-paper' })}
            className="rounded-xl p-3 font-arena font-bold text-xs transition-all hover:scale-105"
            style={{ background: 'oklch(0.78 0.18 85 / 0.15)', color: 'oklch(0.78 0.18 85)', border: '1px solid oklch(0.78 0.18 85 / 0.4)' }}
          >
            📝 Mock Paper
          </button>
        </div>
      </div>
    </div>
  );
}
