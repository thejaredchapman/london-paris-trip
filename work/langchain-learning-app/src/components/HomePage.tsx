import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { frameworks, comparisonRows } from '../data/frameworks';
import type { FrameworkConfig } from '../data/frameworks';
import { cn } from '../lib/utils';

interface HomePageProps {
  onSelectFramework: (frameworkId: string) => void;
  frameworkProgress: Record<string, number>;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring' as const, stiffness: 80, damping: 15 },
  },
};

const curveColors: Record<string, string> = {
  Low: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  Medium: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  High: 'text-rose-400 bg-rose-400/10 border-rose-400/20',
};

function getValueStyle(value: string) {
  const lower = value.toLowerCase();
  if (['full support', 'excellent', 'advanced', 'built-in', 'core feature', 'very large', 'multiple types'].includes(lower)) {
    return 'text-emerald-400';
  }
  if (['no', 'limited', 'basic logging'].includes(lower)) {
    return 'text-slate-500';
  }
  return 'text-slate-300';
}

function FrameworkCard({ fw, onSelect, progress }: { fw: FrameworkConfig; onSelect: () => void; progress: number }) {
  return (
    <motion.button
      variants={itemVariants}
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      className={cn(
        'glass-panel p-6 rounded-3xl relative overflow-hidden text-left transition-all duration-500 group cursor-pointer',
        fw.accentBorder,
        'hover:shadow-[0_0_40px_rgba(255,255,255,0.05)]'
      )}
    >
      {/* Framework color glow */}
      <div className={cn(
        'absolute -bottom-12 -right-12 w-40 h-40 rounded-full blur-[50px] opacity-20 group-hover:opacity-40 transition-opacity duration-500',
        `bg-gradient-to-br ${fw.gradient}`
      )} />

      {/* Header */}
      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className={cn('p-3 rounded-xl', fw.accentBg)}>
            <fw.icon className={cn('w-6 h-6', fw.accentText)} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">{fw.name}</h3>
            <p className="text-slate-400 text-sm">{fw.tagline}</p>
          </div>
        </div>
        <span className={cn('px-3 py-1 text-xs font-semibold rounded-full border', curveColors[fw.learningCurve])}>
          {fw.learningCurve}
        </span>
      </div>

      {/* Language */}
      <div className="mb-4 relative z-10">
        <span className="text-xs text-slate-500">{fw.language}</span>
      </div>

      {/* Strengths */}
      <ul className="space-y-1.5 mb-5 relative z-10">
        {fw.strengths.slice(0, 3).map((s, i) => (
          <li key={i} className="flex items-start gap-2 text-sm">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400/70 flex-shrink-0 mt-0.5" />
            <span className="text-slate-400">{s}</span>
          </li>
        ))}
      </ul>

      {/* Best for tags */}
      <div className="flex flex-wrap gap-1.5 mb-5 relative z-10">
        {fw.bestFor.slice(0, 3).map((b, i) => (
          <span key={i} className={cn('px-2 py-0.5 text-[11px] rounded-md border', fw.accentBg, fw.accentBorder, fw.accentText)}>
            {b}
          </span>
        ))}
      </div>

      {/* Progress + CTA */}
      <div className="flex items-center justify-between relative z-10">
        {progress > 0 ? (
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-20 bg-white/5 rounded-full overflow-hidden">
              <div className={cn('h-full rounded-full bg-gradient-to-r', fw.gradient)} style={{ width: `${progress}%` }} />
            </div>
            <span className="text-xs text-slate-500">{progress}%</span>
          </div>
        ) : (
          <span className="text-xs text-slate-500">{fw.modules.length} modules</span>
        )}
        <span className={cn('flex items-center gap-1 text-sm font-medium group-hover:gap-2 transition-all', fw.accentText)}>
          Start Learning <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </motion.button>
  );
}

export function HomePage({ onSelectFramework, frameworkProgress }: HomePageProps) {
  return (
    <div className="min-h-screen relative">
      {/* Dynamic gradient background */}
      <div className="fixed inset-0 -z-10 gradient-shift" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto px-4 py-12 md:py-20"
      >
        {/* Hero */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="w-6 h-6 text-indigo-400" />
            <span className="text-sm font-medium text-indigo-300 tracking-wider uppercase">Interactive Learning Platform</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Master LLM
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400"> Frameworks</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">
            Learn LangChain, LlamaIndex, Haystack, and CrewAI through interactive modules, code examples, and hands-on quizzes.
          </p>
        </motion.div>

        {/* Framework Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {frameworks.map((fw) => (
            <FrameworkCard
              key={fw.id}
              fw={fw}
              onSelect={() => onSelectFramework(fw.id)}
              progress={frameworkProgress[fw.id] ?? 0}
            />
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div variants={itemVariants} className="glass-panel p-6 md:p-8 rounded-3xl">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            Feature Comparison
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left text-slate-400 font-semibold py-3 pr-4 w-40">Feature</th>
                  {frameworks.map((fw) => (
                    <th key={fw.id} className={cn('text-center font-semibold py-3 px-3', fw.accentText)}>
                      {fw.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="text-slate-300 font-medium py-3 pr-4">{row.feature}</td>
                    {frameworks.map((fw) => {
                      const val = row.values[fw.id];
                      return (
                        <td key={fw.id} className={cn('text-center py-3 px-3 text-sm', getValueStyle(val))}>
                          {val.toLowerCase() === 'no' ? (
                            <XCircle className="w-4 h-4 text-slate-600 mx-auto" />
                          ) : (
                            val
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
