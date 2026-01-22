emerald-quiz/
├─ backend/                 # Node/Express backend (Render)
│   ├─ .env                 # Store MONGO_URI here
│   ├─ package.json
│   ├─ server.js            # Main Express server
│   └─ routes/
│       └─ addUser.js       # POST /addUser route
├─ frontend/                # Your React app (Vite + TS + shadcn)
│   ├─ package.json
│   ├─ vite.config.ts
│   └─ src/
│       └─ components/
│           └─ auth/
│               └─ EmailLogin.tsx
├─ README.md



## ONLY BACKEND STRUCTURE


backend/
├─ server.ts           # Main Express server
├─ .env                # MongoDB URI + allowed email
├─ models/
│  └─ User.ts          # Mongoose model for scores
├─ routes/
│  └─ userRoutes.ts    # Routes to add user, get leaderboard
├─ controllers/
│  └─ userController.ts # Logic to save score, get leaderboard
