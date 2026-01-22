const API_BASE = "http://localhost:5000/api/quiz";

export const api = {
  login: async (email: string) => {
    const res = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    if (!res.ok) throw new Error("Login failed");
    return res.json();
  },

  submitScore: async (email: string, score: number, answers: any[]) => {
    const res = await fetch(`${API_BASE}/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, score, answers }),
    });

    if (!res.ok) throw new Error("Submit failed");
    return res.json();
  },

  leaderboard: async () => {
    const res = await fetch(`${API_BASE}/leaderboard`);
    return res.json();
  },

  getAnswers: async (email: string) => {
    const res = await fetch(`${API_BASE}/answers/${email}`);
    return res.json();
  },
};
