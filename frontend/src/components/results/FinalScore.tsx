import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Star,
  Target,
  PartyPopper,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface FinalScoreProps {
  email: string; // email from login
  score: number;
  totalQuestions: number;
  answers?: any[]; // optional, can be array of { questionId, selectedAnswer }
  onViewAnswers: () => void;
  onViewLeaderboard: () => void;
}

type Status = "saving" | "saved" | "exists" | "error";

export const FinalScore = ({
  email,
  score,
  totalQuestions,
  answers = [],
  onViewAnswers,
  onViewLeaderboard,
}: FinalScoreProps) => {
  const [status, setStatus] = useState<Status>("saving");
  const [retry, setRetry] = useState(0);

  const API_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

  const percentage = Math.round((score / totalQuestions) * 100);

  // 🔹 Save score to backend
  const saveScore = async () => {
    if (!email || score === undefined || !totalQuestions) return;

    setStatus("saving");
    try {
      const res = await fetch(`${API_URL}/api/quiz/save-score`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, score, totalQuestions, answers }),
      });

      if (res.status === 409) setStatus("exists"); // already saved
      else if (!res.ok) {
        const data = await res.json();
        console.error("Save score failed:", data);
        setStatus("error");
      } else setStatus("saved");
    } catch (err) {
      console.error("Save score error:", err);
      setStatus("error");
    }
  };

  // ✅ Save score on mount or retry
  useEffect(() => {
    saveScore();
  }, [retry]);

  // 💬 Message based on score percentage
  const getMessage = () => {
    if (percentage === 100) return { text: "Perfect Score!", icon: Trophy, emoji: "🏆" };
    if (percentage >= 80) return { text: "Excellent!", icon: Star, emoji: "🌟" };
    if (percentage >= 60) return { text: "Good Job!", icon: Target, emoji: "👍" };
    if (percentage >= 40) return { text: "Nice Try!", icon: PartyPopper, emoji: "💪" };
    return { text: "Keep Learning!", icon: Target, emoji: "📚" };
  };

  const message = getMessage();
  const MessageIcon = message.icon;

  const StatusBadge = () => {
    switch (status) {
      case "saving":
        return (
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Loader2 className="w-4 h-4 animate-spin" /> Saving score...
          </div>
        );
      case "saved":
        return (
          <div className="flex items-center gap-2 text-green-500 text-sm">
            <CheckCircle className="w-4 h-4" /> Score saved successfully
          </div>
        );
      case "exists":
        return (
          <div className="flex items-center gap-2 text-yellow-500 text-sm">
            <AlertCircle className="w-4 h-4" /> Score already recorded
          </div>
        );
      case "error":
        return (
          <div className="flex flex-col items-center gap-2 text-red-500 text-sm">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4" /> Failed to save score
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setRetry((r) => r + 1)}
              className="mt-1"
            >
              Retry
            </Button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background to-accent/20">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, type: "spring" }}
        className="w-full max-w-md"
      >
        <Card className="border-border/50 shadow-xl">
          <div className="h-2 bg-gradient-to-r from-primary to-primary/80" />
          <CardContent className="p-8 text-center">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="mx-auto mb-6 w-24 h-24 rounded-2xl bg-primary flex items-center justify-center"
            >
              <MessageIcon className="w-12 h-12 text-primary-foreground" />
            </motion.div>

            <h1 className="text-3xl font-bold mb-2">
              {message.text} <span>{message.emoji}</span>
            </h1>
            <p className="text-muted-foreground mb-4">Quiz completed</p>

            <div className="mb-6 flex justify-center">
              <StatusBadge />
            </div>

            <div className="mb-8">
              <div className="inline-flex items-baseline gap-1 px-8 py-4 rounded-2xl bg-primary/10 border border-primary/20">
                <span className="text-6xl font-bold text-primary">{score}</span>
                <span className="text-2xl text-muted-foreground">/ {totalQuestions}</span>
              </div>
              <p className="mt-3 text-muted-foreground">{percentage}% correct</p>
            </div>

            <div className="space-y-3">
              <Button onClick={onViewAnswers} className="w-full h-12 font-semibold">
                Review My Answers
              </Button>
              <Button
                onClick={onViewLeaderboard}
                variant="outline"
                className="w-full h-12 font-semibold"
              >
                View Leaderboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
