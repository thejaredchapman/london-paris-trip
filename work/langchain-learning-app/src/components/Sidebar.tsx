 
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { langchainModules } from '../data/langchainContent';
import { Lightbulb, Layers } from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (id: string) => void;
}

export function Sidebar({ activeSection, setActiveSection }: SidebarProps) {
  return (
    <motion.aside 
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full md:w-72 flex-shrink-0 flex flex-col gap-6"
    >
      <div className="glass-panel p-6 rounded-2xl flex items-center gap-3">
        <div className="p-3 bg-indigo-500/20 rounded-xl">
          <Layers className="w-8 h-8 text-indigo-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
            LangChain Hub
          </h1>
          <p className="text-sm text-slate-400">Interactive Learning</p>
        </div>
      </div>

      <nav className="glass-panel p-4 rounded-2xl flex-1 flex flex-col gap-2">
        <div className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Learning Modules
        </div>
        {langchainModules.map((module) => {
          const Icon = module.icon;
          const isActive = activeSection === module.id;
          
          return (
            <button
              key={module.id}
              onClick={() => setActiveSection(module.id)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 relative overflow-hidden group",
                isActive 
                  ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.15)]" 
                  : "text-slate-300 hover:bg-white/5 hover:text-white border border-transparent"
              )}
            >
              {isActive && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-transparent"
                  initial={false}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <Icon className={cn("w-5 h-5 relative z-10", isActive ? "text-indigo-400" : "text-slate-400 group-hover:text-slate-300")} />
              <span className="font-medium relative z-10">{module.title}</span>
            </button>
          );
        })}

        <div className="mt-6 mb-2 px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Practice
        </div>
        
        <button
          onClick={() => setActiveSection('projects')}
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 relative overflow-hidden group",
            activeSection === 'projects' 
              ? "bg-purple-500/20 text-purple-300 border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.15)]" 
              : "text-slate-300 hover:bg-white/5 hover:text-white border border-transparent"
          )}
        >
          {activeSection === 'projects' && (
             <motion.div 
             layoutId="activeTab"
             className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-transparent"
             initial={false}
             transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
           />
          )}
          <Lightbulb className={cn("w-5 h-5 relative z-10", activeSection === 'projects' ? "text-purple-400" : "text-slate-400 group-hover:text-slate-300")} />
          <span className="font-medium relative z-10">Project Ideas</span>
        </button>

      </nav>
    </motion.aside>
  );
}
