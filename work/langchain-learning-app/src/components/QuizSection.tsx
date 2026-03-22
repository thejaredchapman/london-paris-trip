import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, ChevronRight, RotateCcw, Trophy, XCircle, CheckCircle2 } from 'lucide-react';
import { getQuizForModule } from '../data/quizData';
import { cn } from '../lib/utils';

interface QuizSectionProps {
  moduleId: string;
  onComplete?: (moduleId: string, score: number) => void;
  bestScore?: number;
  accentColor?: string;
}

const optionLetters = ['A', 'B', 'C', 'D'];

export function QuizSection({ moduleId, onComplete, bestScore, accentColor = 'indigo' }: QuizSectionProps) {
  const quiz = getQuizForModule(moduleId);
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!quiz) return null;

  const questions = quiz.questions;
  const current = questions[currentIndex];
  const isCorrect = selectedAnswer === current?.correctIndex;
  const totalQuestions = questions.length;
  const scorePercent = Math.round((correctCount / totalQuestions) * 100);

  const accentBg = `bg-${accentColor}-500/20`;
  const accentBorder = `border-${accentColor}-500/30`;
  const accentText = `text-${accentColor}-300`;

  const handleCheck = useCallback(() => {
    if (selectedAnswer === null) return;
    setIsAnswered(true);
    if (selectedAnswer === current.correctIndex) {
      setCorrectCount(prev => prev + 1);
    }
  }, [selectedAnswer, current]);

  const handleNext = useCallback(() => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setFinished(true);
      const finalScore = Math.round((correctCount / totalQuestions) * 100);
      onComplete?.(moduleId, finalScore);
    }
  }, [currentIndex, totalQuestions, correctCount, onComplete, moduleId]);

  const handleRetake = useCallback(() => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setCorrectCount(0);
    setFinished(false);
    setStarted(true);
  }, []);

  if (!started) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn('glass-panel p-8 rounded-3xl border-t-2 text-center', `border-t-${accentColor}-500/50`)}
      >
        <Brain className={cn('w-10 h-10 mx-auto mb-4', `text-${accentColor}-400`)} />
        <h3 className="text-2xl font-bold text-white mb-2">Test Your Knowledge</h3>
        <p className="text-slate-400 mb-1">{totalQuestions} questions to check your understanding</p>
        {bestScore !== undefined && (
          <p className={cn('text-sm mb-4', accentText)}>
            Your best score: <span className="font-bold">{bestScore}%</span>
          </p>
        )}
        <button
          onClick={() => setStarted(true)}
          className={cn('mt-4 px-6 py-3 border rounded-xl hover:brightness-125 transition-all font-medium', accentBg, accentBorder, accentText)}
        >
          Start Quiz
        </button>
      </motion.div>
    );
  }

  if (finished) {
    const color = scorePercent >= 80 ? 'emerald' : scorePercent >= 50 ? 'amber' : 'rose';
    const message = scorePercent >= 80 ? 'Excellent!' : scorePercent >= 50 ? 'Good effort!' : 'Keep studying!';

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel p-8 rounded-3xl text-center"
      >
        <Trophy className={cn('w-12 h-12 mx-auto mb-4', `text-${color}-400`)} />
        <h3 className="text-2xl font-bold text-white mb-2">{message}</h3>
        <div className={cn('text-5xl font-bold my-4', `text-${color}-400`)}>
          {scorePercent}%
        </div>
        <p className="text-slate-400 mb-6">
          You got {correctCount} out of {totalQuestions} correct
        </p>
        {scorePercent >= 80 && (
          <p className="text-emerald-400 text-sm mb-4 flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Module marked as complete!
          </p>
        )}
        <button
          onClick={handleRetake}
          className="px-6 py-3 bg-white/5 border border-white/10 text-slate-300 rounded-xl hover:bg-white/10 transition-all font-medium flex items-center gap-2 mx-auto"
        >
          <RotateCcw className="w-4 h-4" /> Retake Quiz
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-8 rounded-3xl"
    >
      <div className="flex justify-between items-center mb-2 text-sm">
        <span className="text-slate-400">Question {currentIndex + 1} of {totalQuestions}</span>
        <span className={cn('font-medium', accentText)}>{Math.round((currentIndex / totalQuestions) * 100)}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-6">
        <motion.div
          className={cn('h-full rounded-full bg-gradient-to-r', `from-${accentColor}-500 to-purple-500`)}
          initial={{ width: 0 }}
          animate={{ width: `${(currentIndex / totalQuestions) * 100}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <h4 className="text-lg font-semibold text-white mb-6">{current.question}</h4>

          <div className="space-y-3 mb-6">
            {current.options.map((option, i) => {
              let optionStyle = 'border-white/10 hover:border-white/20 hover:bg-white/[0.03]';

              if (isAnswered) {
                if (i === current.correctIndex) {
                  optionStyle = 'border-emerald-500/50 bg-emerald-500/10';
                } else if (i === selectedAnswer && i !== current.correctIndex) {
                  optionStyle = 'border-rose-500/50 bg-rose-500/10';
                } else {
                  optionStyle = 'border-white/5 opacity-50';
                }
              } else if (selectedAnswer === i) {
                optionStyle = cn(`border-${accentColor}-500/50`, `bg-${accentColor}-500/10`);
              }

              return (
                <motion.button
                  key={i}
                  whileTap={!isAnswered ? { scale: 0.98 } : undefined}
                  onClick={() => !isAnswered && setSelectedAnswer(i)}
                  disabled={isAnswered}
                  className={cn(
                    'w-full flex items-center gap-3 p-4 rounded-xl border transition-all duration-200 text-left',
                    optionStyle
                  )}
                >
                  <span className={cn(
                    'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0',
                    isAnswered && i === current.correctIndex
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : isAnswered && i === selectedAnswer
                        ? 'bg-rose-500/20 text-rose-400'
                        : selectedAnswer === i
                          ? cn(`bg-${accentColor}-500/20`, `text-${accentColor}-400`)
                          : 'bg-white/5 text-slate-400'
                  )}>
                    {optionLetters[i]}
                  </span>
                  <span className={cn(
                    'text-sm',
                    isAnswered && i === current.correctIndex ? 'text-emerald-300' : 'text-slate-300'
                  )}>
                    {option}
                  </span>
                  {isAnswered && i === current.correctIndex && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 ml-auto flex-shrink-0" />
                  )}
                  {isAnswered && i === selectedAnswer && i !== current.correctIndex && (
                    <XCircle className="w-5 h-5 text-rose-400 ml-auto flex-shrink-0" />
                  )}
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence>
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className={cn(
                  'p-4 rounded-xl mb-6 border',
                  isCorrect ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-amber-500/5 border-amber-500/20'
                )}>
                  <p className={cn('text-sm font-medium mb-1', isCorrect ? 'text-emerald-400' : 'text-amber-400')}>
                    {isCorrect ? 'Correct!' : 'Not quite.'}
                  </p>
                  <p className="text-slate-400 text-sm">{current.explanation}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-end gap-3">
        {!isAnswered ? (
          <button
            onClick={handleCheck}
            disabled={selectedAnswer === null}
            className={cn(
              'px-5 py-2.5 rounded-xl font-medium transition-all flex items-center gap-2',
              selectedAnswer !== null
                ? cn(accentBg, accentBorder, accentText, 'hover:brightness-125')
                : 'bg-white/5 border border-white/10 text-slate-500 cursor-not-allowed'
            )}
          >
            Check Answer
          </button>
        ) : (
          <button
            onClick={handleNext}
            className={cn('px-5 py-2.5 border rounded-xl hover:brightness-125 transition-all font-medium flex items-center gap-2', accentBg, accentBorder, accentText)}
          >
            {currentIndex < totalQuestions - 1 ? 'Next Question' : 'See Results'}
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </motion.div>
  );
}
