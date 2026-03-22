import { useState, useEffect, useCallback } from 'react';
import { frameworks } from '../data/frameworks';

const STORAGE_KEY = 'llm-frameworks-progress';

export interface FrameworkProgress {
  completedModules: string[];
  quizScores: Record<string, number>;
}

export interface ProgressState {
  [frameworkId: string]: FrameworkProgress;
}

const defaultFrameworkProgress: FrameworkProgress = { completedModules: [], quizScores: {} };

function loadProgress(): ProgressState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as ProgressState) : {};
  } catch {
    return {};
  }
}

function getProgress(state: ProgressState, frameworkId: string): FrameworkProgress {
  return state[frameworkId] ?? defaultFrameworkProgress;
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(loadProgress);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const markModuleComplete = useCallback((frameworkId: string, moduleId: string) => {
    setProgress(prev => {
      const fw = getProgress(prev, frameworkId);
      if (fw.completedModules.includes(moduleId)) return prev;
      return {
        ...prev,
        [frameworkId]: {
          ...fw,
          completedModules: [...fw.completedModules, moduleId],
        },
      };
    });
  }, []);

  const saveQuizScore = useCallback((frameworkId: string, moduleId: string, score: number) => {
    setProgress(prev => {
      const fw = getProgress(prev, frameworkId);
      return {
        ...prev,
        [frameworkId]: {
          ...fw,
          quizScores: {
            ...fw.quizScores,
            [moduleId]: Math.max(fw.quizScores[moduleId] ?? 0, score),
          },
        },
      };
    });
  }, []);

  const getFrameworkProgress = useCallback(
    (frameworkId: string) => getProgress(progress, frameworkId),
    [progress]
  );

  const getCompletionPercentage = useCallback(
    (frameworkId: string) => {
      const fw = getProgress(progress, frameworkId);
      const framework = frameworks.find(f => f.id === frameworkId);
      if (!framework || framework.modules.length === 0) return 0;
      return Math.round((fw.completedModules.length / framework.modules.length) * 100);
    },
    [progress]
  );

  const getAllProgressPercentages = useCallback((): Record<string, number> => {
    const result: Record<string, number> = {};
    for (const fw of frameworks) {
      result[fw.id] = getCompletionPercentage(fw.id);
    }
    return result;
  }, [getCompletionPercentage]);

  return {
    progress,
    markModuleComplete,
    saveQuizScore,
    getFrameworkProgress,
    getCompletionPercentage,
    getAllProgressPercentages,
  };
}
