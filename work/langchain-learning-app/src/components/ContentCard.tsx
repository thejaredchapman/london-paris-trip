 
import { motion } from 'framer-motion';
import type { SectionData } from '../data/langchainContent';
import { CodeBlock } from './CodeBlock';

interface ContentCardProps {
  module: SectionData;
}

// Animation variants for staggered child rendering
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring" as const, stiffness: 100 }
  }
};

export function ContentCard({ module }: ContentCardProps) {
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
        {/* Decorative background blur */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/20 rounded-full blur-[60px]" />
        
        <div className="flex items-center gap-4 mb-4 relative z-10">
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 shadow-lg">
            <Icon className="w-8 h-8 text-indigo-400" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">{module.title}</h2>
            <p className="text-indigo-200/80 text-lg">{module.description}</p>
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
              <span className="w-2 h-2 rounded-full bg-indigo-500" />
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
    </motion.div>
  );
}
