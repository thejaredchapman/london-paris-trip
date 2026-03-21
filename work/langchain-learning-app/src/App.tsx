import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sidebar } from './components/Sidebar';
import { ContentCard } from './components/ContentCard';
import { ProjectCard } from './components/ProjectCard';
import { langchainModules, projectIdeas } from './data/langchainContent';
import { Sparkles } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState(langchainModules[0].id);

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
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-purple-500/10 blur-[80px]" />
            <Sparkles className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white mb-3">Project Lab</h2>
            <p className="text-purple-200/80 text-lg max-w-2xl mx-auto">
              Test your knowledge with these agnostic, framework-focused projects. No external API keys needed if you mock the data properly!
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            {projectIdeas.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>
        </motion.div>
      );
    }

    const activeModule = langchainModules.find(m => m.id === activeSection);
    
    if (activeModule) {
      return (
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 1.02, filter: "blur(4px)" }}
          transition={{ duration: 0.4, type: "spring", bounce: 0 }}
          className="w-full"
        >
          <ContentCard module={activeModule} />
        </motion.div>
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col md:flex-row gap-8 max-w-[1600px] mx-auto">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main className="flex-1 min-w-0 py-4 relative">
        {/* Background glow effects for the main content area */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] pointer-events-none" />
        
        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
