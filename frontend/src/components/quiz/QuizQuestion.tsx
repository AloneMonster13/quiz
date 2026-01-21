import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CircularTimer } from './CircularTimer';
import { AnswerOption } from './AnswerOption';
import { useTimer } from '@/hooks/useTimer';
import { Question } from '@/data/questions';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface QuizQuestionProps {
  question: Question;
  shuffledOptions: string[];
  questionNumber: number;
  totalQuestions: number;
  onSubmit: (answer: string | null) => void;
}

export const QuizQuestion = ({
  question,
  shuffledOptions,
  questionNumber,
  totalQuestions,
  onSubmit,
}: QuizQuestionProps) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleTimeout = useCallback(() => {
    if (!hasSubmitted) {
      setHasSubmitted(true);
      onSubmit(null);
    }
  }, [hasSubmitted, onSubmit]);

  const { timeLeft } = useTimer({
    duration: 7,
    onTimeout: handleTimeout,
    isActive: !hasSubmitted,
  });

  // Reset state when question changes
  useEffect(() => {
    setSelectedAnswer(null);
    setHasSubmitted(false);
  }, [question.id]);

  const handleSubmit = () => {
    if (!hasSubmitted) {
      setHasSubmitted(true);
      onSubmit(selectedAnswer);
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={question.id}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-2xl mx-auto"
      >
        <Card className="glass-card border-border/50 overflow-hidden">
          {/* Progress bar */}
          <div className="h-1 bg-muted">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-primary/80"
              initial={{ width: `${((questionNumber - 1) / totalQuestions) * 100}%` }}
              animate={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          <CardContent className="p-6 sm:p-8">
            {/* Header with timer and progress */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex flex-col">
                <span className="text-sm text-muted-foreground">Question</span>
                <span className="text-2xl font-bold text-primary">
                  {questionNumber} <span className="text-muted-foreground text-lg">/ {totalQuestions}</span>
                </span>
              </div>
              <CircularTimer timeLeft={timeLeft} duration={7} />
            </div>

            {/* Question */}
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xl sm:text-2xl font-semibold text-foreground mb-8 leading-relaxed"
            >
              {question.question}
            </motion.h2>

            {/* Options */}
            <div className="space-y-3 mb-6">
              {shuffledOptions.map((option, index) => (
                <AnswerOption
                  key={`${question.id}-${option}`}
                  option={option}
                  index={index}
                  isSelected={selectedAnswer === option}
                  onSelect={() => !hasSubmitted && setSelectedAnswer(option)}
                  disabled={hasSubmitted}
                />
              ))}
            </div>

            {/* Submit button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Button
                onClick={handleSubmit}
                disabled={hasSubmitted}
                className="w-full h-12 text-base font-semibold bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-lg"
              >
                {hasSubmitted ? 'Submitting...' : selectedAnswer ? 'Submit Answer' : 'Skip Question'}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
};
