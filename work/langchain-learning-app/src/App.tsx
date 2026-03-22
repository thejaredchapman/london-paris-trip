import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sidebar } from './components/Sidebar';
import { ContentCard } from './components/ContentCard';
import { ProjectCard } from './components/ProjectCard';
import { HomePage } from './components/HomePage';
import { getFramework } from './data/frameworks';
import { useProgress } from './hooks/useProgress';
import { Sparkles } from 'lucide-react';
import { cn } from './lib/utils';

function App() {
  const [activeFramework, setActiveFramework] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('');
  const { markModuleComplete, saveQuizScore, getFrameworkProgress, getCompletionPercentage, getAllProgressPercentages } = useProgress();

  const framework = activeFramework ? getFramework(activeFramework) : null;
  const fwProgress = activeFramework ? getFrameworkProgress(activeFramework) : null;

  const handleSelectFramework = useCallback((frameworkId: string) => {
    const fw = getFramework(frameworkId);
    if (fw) {
      setActiveFramework(frameworkId);
      setActiveSection(fw.modules[0]?.id ?? '');
    }
  }, []);

  const handleBack = useCallback(() => {
    setActiveFramework(null);
    setActiveSection('');
  }, []);

  const handleQuizComplete = useCallback((moduleId: string, score: number) => {
    if (!activeFramework) return;
    saveQuizScore(activeFramework, moduleId, score);
    if (score >= 80) {
      markModuleComplete(activeFramework, moduleId);
    }
  }, [activeFramework, saveQuizScore, markModuleComplete]);

  // Home page
  if (!framework) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="home"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <HomePage
            onSelectFramework={handleSelectFramework}
            frameworkProgress={getAllProgressPercentages()}
          />
        </motion.div>
      </AnimatePresence>
    );
  }

  // Framework learning page
  const completionPct = getCompletionPercentage(activeFramework!);

  const renderContent = () => {
    if (activeSection === 'projects') {
      return (
        <motion.div
          key="projects"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-4xl mx-auto space-y-8"
        >
          <div className="glass-panel p-8 rounded-3xl mb-8 relative overflow-hidden text-center">
            <div className={cn('absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full blur-[80px] opacity-10', `bg-gradient-to-br ${framework.gradient}`)} />
            <Sparkles className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white mb-3">{framework.name} Project Lab</h2>
            <p className="text-purple-200/80 text-lg max-w-2xl mx-auto">
              Test your {framework.name} knowledge with these hands-on projects. No external API keys needed if you mock the data properly!
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {framework.projects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>
        </motion.div>
      );
    }

    const activeModule = framework.modules.find(m => m.id === activeSection);

    if (activeModule) {
      return (
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 1.02, filter: 'blur(4px)' }}
          transition={{ duration: 0.4, type: 'spring', bounce: 0 }}
          className="w-full"
        >
          <ContentCard
            module={activeModule}
            onQuizComplete={handleQuizComplete}
            bestScore={fwProgress?.quizScores[activeModule.id]}
            accentColor={framework.color}
            gradient={framework.gradient}
          />
        </motion.div>
      );
    }

    return null;
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeFramework}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="gradient-static min-h-screen"
      >
        <div className="min-h-screen p-4 md:p-8 flex flex-col md:flex-row gap-8 max-w-[1600px] mx-auto">
          <Sidebar
            framework={framework}
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            completedModules={fwProgress?.completedModules ?? []}
            completionPercentage={completionPct}
            onBack={handleBack}
          />

          <main className="flex-1 min-w-0 py-4 relative">
            <div className={cn('absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] pointer-events-none opacity-20', `bg-gradient-to-br ${framework.gradient}`)} />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] pointer-events-none" />

            <AnimatePresence mode="wait">
              {renderContent()}
            </AnimatePresence>
          </main>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default App;
