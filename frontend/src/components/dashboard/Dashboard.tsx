import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Play, Trophy, ClipboardList, LogOut } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface DashboardProps {
  email: string;
  hasPlayed: boolean;
  score: number | null;
  onStartQuiz: () => void;
  onViewAnswers: () => void;
  onViewLeaderboard: () => void;
  onLogout: () => void;
}

export const Dashboard = ({
  email,
  hasPlayed,
  score,
  onStartQuiz,
  onViewAnswers,
  onViewLeaderboard,
  onLogout,
}: DashboardProps) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 bg-background overflow-hidden">
      {/* 🌌 Animated gradient background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background/20 to-primary/20"
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      />

      {/* 🔵 Glowing animated blobs */}
      <motion.div
        className="absolute w-[400px] h-[400px] bg-primary/20 rounded-full blur-3xl top-[-100px] left-[-100px]"
        animate={{ scale: [1, 1.3, 1], x: [0, 50, 0], y: [0, 50, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl bottom-[-120px] right-[-120px]"
        animate={{ scale: [1.2, 1, 1.2], x: [0, -60, 0], y: [0, -40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ✨ Floating icons */}
      {[...Array(12)].map((_, i) => {
        const Icon = i % 2 === 0 ? Brain : Trophy;
        return (
          <motion.div
            key={i}
            className="absolute text-primary/30"
            style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }}
            initial={{ opacity: 0.2, scale: 0.7 }}
            animate={{ opacity: [0.2, 0.8, 0.2], scale: [0.7, 1.2, 0.7], y: [0, -20, 0] }}
            transition={{ duration: 3 + Math.random() * 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Icon size={16 + Math.random() * 20} />
          </motion.div>
        );
      })}

      {/* 🧊 Dashboard card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md"
      >
        <Card className="glass-card border-border/50 overflow-hidden backdrop-blur-xl shadow-xl">
          <div className="h-2 bg-gradient-to-r from-primary via-primary/80 to-primary" />
          <CardContent className="p-8">
            {/* Logo & user info */}
            <div className="text-center mb-8">
              <motion.div
                className="mx-auto mb-4 w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Brain className="w-10 h-10 text-primary-foreground" />
              </motion.div>
              <h1 className="text-3xl font-bold mb-2">
                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  Quiz Master
                </span>
              </h1>
              <p className="text-muted-foreground">
                Welcome, <span className="text-foreground font-medium">{email}</span>
              </p>
            </div>

            {hasPlayed && score !== null ? (
              /* Already played */
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
                <div className="text-center p-6 rounded-2xl bg-primary/10 border border-primary/20">
                  <p className="text-sm text-muted-foreground mb-2">Your Final Score</p>
                  <div className="text-5xl font-bold text-primary mb-2">
                    {score}<span className="text-2xl text-muted-foreground">/10</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Quiz completed!</p>
                </div>

                <div className="space-y-3">
                  <Button
                    onClick={onViewAnswers}
                    className="w-full h-12 text-base font-semibold bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-lg"
                  >
                    <ClipboardList className="w-5 h-5 mr-2" />
                    Review My Answers
                  </Button>
                  <Button
                    onClick={onViewLeaderboard}
                    variant="outline"
                    className="w-full h-12 text-base font-semibold border-primary/50 hover:bg-primary/10"
                  >
                    <Trophy className="w-5 h-5 mr-2" />
                    View Leaderboard
                  </Button>
                </div>
              </motion.div>
            ) : (
              /* Ready to play */
              <motion.div className="space-y-6">
                <div className="text-center p-6 rounded-2xl bg-muted/50 border border-border/50">
                  <p className="text-muted-foreground mb-1">Ready to test your knowledge?</p>
                  <p className="text-sm text-muted-foreground">10 questions • 7 seconds each • One attempt only</p>
                </div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    onClick={onStartQuiz}
                    className="w-full h-14 text-lg font-bold bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      initial={{ x: "-100%" }}
                      animate={{ x: "100%" }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    />
                    <Play className="w-6 h-6 mr-2 group-hover:scale-110 transition-transform" />
                    Play Game
                  </Button>
                </motion.div>

                <Button
                  onClick={onViewLeaderboard}
                  variant="ghost"
                  className="w-full h-10 text-muted-foreground hover:text-foreground hover:bg-primary/10"
                >
                  <Trophy className="w-4 h-4 mr-2" />
                  View Leaderboard
                </Button>
              </motion.div>
            )}

            {/* Logout */}
            <div className="mt-6 pt-6 border-t border-border/50">
              <Button
                onClick={onLogout}
                variant="ghost"
                size="sm"
                className="w-full text-muted-foreground hover:text-foreground"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign out
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
