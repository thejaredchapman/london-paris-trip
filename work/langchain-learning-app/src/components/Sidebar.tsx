import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import { ArrowLeft, Lightbulb, CheckCircle2 } from 'lucide-react';
import type { FrameworkConfig } from '../data/frameworks';

interface SidebarProps {
  framework: FrameworkConfig;
  activeSection: string;
  setActiveSection: (id: string) => void;
  completedModules: string[];
  completionPercentage: number;
  onBack: () => void;
}

export function Sidebar({ framework, activeSection, setActiveSection, completedModules, completionPercentage, onBack }: SidebarProps) {
  return (
    <motion.aside
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full md:w-72 flex-shrink-0 flex flex-col gap-6"
    >
      {/* Back button */}
      <button
        onClick={onBack}
        className="glass-panel px-4 py-3 rounded-2xl flex items-center gap-2 text-slate-400 hover:text-white hover:bg-white/5 transition-all text-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </button>

      {/* Framework header */}
      <div className="glass-panel p-6 rounded-2xl flex items-center gap-3">
        <div className={cn('p-3 rounded-xl', framework.accentBg)}>
          <framework.icon className={cn('w-8 h-8', framework.accentText)} />
        </div>
        <div>
          <h1 className={cn('text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r', framework.gradient)}>
            {framework.name}
          </h1>
          <p className="text-sm text-slate-400">Interactive Learning</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="glass-panel p-4 rounded-2xl">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-slate-400">Progress</span>
          <span className={cn('font-medium', framework.accentText)}>{completionPercentage}%</span>
        </div>
        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className={cn('h-full rounded-full bg-gradient-to-r', framework.gradient)}
            initial={{ width: 0 }}
            animate={{ width: `${completionPercentage}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="glass-panel p-4 rounded-2xl flex-1 flex flex-col gap-2">
        <div className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Learning Modules
        </div>
        {framework.modules.map((module) => {
          const Icon = module.icon;
          const isActive = activeSection === module.id;
          const isComplete = completedModules.includes(module.id);

          return (
            <button
              key={module.id}
              onClick={() => setActiveSection(module.id)}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 relative overflow-hidden group',
                isActive
                  ? cn(framework.accentBg, framework.accentText, framework.accentBorder, framework.accentGlow)
                  : 'text-slate-300 hover:bg-white/5 hover:text-white border border-transparent'
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className={cn('absolute inset-0 bg-gradient-to-r to-transparent opacity-10', framework.gradient)}
                  initial={false}
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <Icon className={cn('w-5 h-5 relative z-10', isActive ? framework.accentText : 'text-slate-400 group-hover:text-slate-300')} />
              <span className="font-medium relative z-10 flex-1 text-left">{module.title}</span>
              <AnimatePresence>
                {isComplete && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="relative z-10"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          );
        })}

        <div className="mt-6 mb-2 px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Practice
        </div>

        <button
          onClick={() => setActiveSection('projects')}
          className={cn(
            'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 relative overflow-hidden group',
            activeSection === 'projects'
              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.15)]'
              : 'text-slate-300 hover:bg-white/5 hover:text-white border border-transparent'
          )}
        >
          {activeSection === 'projects' && (
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-transparent"
              initial={false}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            />
          )}
          <Lightbulb className={cn('w-5 h-5 relative z-10', activeSection === 'projects' ? 'text-purple-400' : 'text-slate-400 group-hover:text-slate-300')} />
          <span className="font-medium relative z-10">Project Ideas</span>
        </button>
      </nav>
    </motion.aside>
  );
}
