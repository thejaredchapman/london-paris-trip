import { motion } from 'framer-motion';
import type { SectionData } from '../data/langchainContent';
import { CodeBlock } from './CodeBlock';
import { QuizSection } from './QuizSection';
import { cn } from '../lib/utils';

interface ContentCardProps {
  module: SectionData;
  onQuizComplete?: (moduleId: string, score: number) => void;
  bestScore?: number;
  accentColor?: string;
  gradient?: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring' as const, stiffness: 100 },
  },
};

export function ContentCard({ module, onQuizComplete, bestScore, accentColor = 'indigo', gradient = 'from-indigo-500 to-purple-500' }: ContentCardProps) {
  const Icon = module.icon;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
      className="w-full max-w-4xl mx-auto"
    >
      <motion.div variants={itemVariants} className="glass-panel p-8 rounded-3xl mb-8 relative overflow-hidden">
        <div className={cn('absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[60px] opacity-20', `bg-gradient-to-br ${gradient}`)} />

        <div className="flex items-center gap-4 mb-4 relative z-10">
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 shadow-lg">
            <Icon className={cn('w-8 h-8', `text-${accentColor}-400`)} />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">{module.title}</h2>
            <p className={cn('text-lg', `text-${accentColor}-200/80`)}>{module.description}</p>
          </div>
        </div>
      </motion.div>

      <div className="space-y-6">
        {module.content.map((section, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className="glass-panel glass-panel-hover p-8 rounded-3xl transition-all duration-300"
          >
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <span className={cn('w-2 h-2 rounded-full', `bg-${accentColor}-500`)} />
              {section.subtitle}
            </h3>

            <div className="text-slate-300 whitespace-pre-line leading-relaxed mb-4">
              {section.text}
            </div>

            {section.code && (
              <CodeBlock code={section.code} language={section.language} />
            )}
          </motion.div>
        ))}
      </div>

      <motion.div variants={itemVariants} className="mt-8">
        <QuizSection
          moduleId={module.id}
          onComplete={onQuizComplete}
          bestScore={bestScore}
          accentColor={accentColor}
        />
      </motion.div>
    </motion.div>
  );
}
