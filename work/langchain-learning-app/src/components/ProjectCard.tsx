 
import { motion } from 'framer-motion';
import type { ProjectData } from '../data/langchainContent';
import { Terminal, Target, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export function ProjectCard({ project, index }: { project: ProjectData, index: number }) {
  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Beginner': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'Intermediate': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'Advanced': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
      default: return 'text-slate-400';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15, type: 'spring' }}
      className="glass-panel p-8 rounded-3xl relative overflow-hidden group hover:border-purple-500/30 transition-all duration-500"
    >
      <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-purple-500/10 rounded-full blur-[40px] group-hover:bg-purple-500/20 transition-all" />
      
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-white/5 rounded-xl">
            <Terminal className="w-6 h-6 text-purple-400" />
          </div>
          <h3 className="text-2xl font-bold text-white">{project.title}</h3>
        </div>
        <span className={cn("px-3 py-1 text-xs font-semibold rounded-full border", getDifficultyColor(project.difficulty))}>
          {project.difficulty}
        </span>
      </div>

      <p className="text-slate-300 text-lg mb-6">
        {project.description}
      </p>

      <div className="bg-black/20 rounded-2xl p-5 mb-6 border border-white/5">
        <h4 className="flex items-center gap-2 text-purple-300 font-semibold mb-3">
          <Target className="w-4 h-4" /> Learning Objectives
        </h4>
        <ul className="space-y-2">
          {project.objectives.map((obj, i) => (
            <li key={i} className="flex items-start gap-2 text-slate-300 text-sm">
              <span className="text-purple-500/50 mt-1">▹</span>
              {obj}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl p-4 flex gap-3 items-start">
        <AlertCircle className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
        <div>
          <span className="text-indigo-300 font-medium text-sm block mb-1">Agnostic Data Tip</span>
          <span className="text-indigo-200/70 text-sm">{project.agnosticDataHint}</span>
        </div>
      </div>
    </motion.div>
  );
}
