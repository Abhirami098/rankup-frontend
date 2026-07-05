# RankUp - Gamified Competitive Learning Platform

A full-stack web application for competitive programming challenges with real-time duels, interactive algorithm visualizations, and global rankings.

## 🎮 Project Overview

RankUp combines education with gamification:
- **Competitive Duels** - Real-time quiz battles against other players
- **Algorithm Visualizations** - Interactive learning (Bubble Sort, Linear Search, Binary Search)
- **Dynamic Leaderboard** - Global rankings with skill levels
- **User Progression** - Track stats, win rates, and skill development
- **Real-time Sync** - Socket.io for instant matchmaking and score updates

## 📁 Project Structure

```
rankup_newf/
├── frontend/              # React + Vite frontend
│   ├── src/
│   │   ├── pages/        # 8 Pages (Login, Dashboard, Duels, Leaderboard, etc)
│   │   ├── components/   # Reusable UI components
│   │   ├── context/      # Auth & Socket contexts
│   │   ├── services/     # API & Socket.io clients
│   │   └── visualizations/ # Algorithm visualizations
│   ├── package.json
│   └── README.md
└── backend/               # Node.js/Express backend
    ├── server.js         # All-in-one server (routes, socket, models)
    ├── package.json
    ├── .env
    └── README.md
```

## 🚀 Quick Start

### Install & Run Backend

```bash
cd backend
npm install
npm run dev
```

Server runs on: **http://localhost:5000**

### Install & Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: **http://localhost:3000**

### Test the App

1. Open http://localhost:3000
2. Login with demo account:
   - Email: `demo@rankup.com`
   - Password: `password123`
3. Or register a new account
4. Start a duel in matchmaking!

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 18, React Router v6
- **Styling:** Tailwind CSS 3, Framer Motion (animations)
- **State:** React Context (Auth & Socket)
- **Real-time:** Socket.io Client 4.5
- **HTTP:** Axios
- **Build Tool:** Vite 5
- **Icons:** Lucide React

### Backend
- **Server:** Express.js 4.18
- **Real-time:** Socket.io 4.5
- **Auth:** JWT (jsonwebtoken 9.1)
- **Security:** bcryptjs 2.4
- **Database:** In-memory (ready for MongoDB)
- **Runtime:** Node.js (ES Modules)

## 📋 Features Implemented

### ✅ Authentication
- User registration with validation
- Email/password login
- JWT token management
- Persistent sessions

### ✅ Pages
1. **Login** - Authentication entry point
2. **Register** - New user account creation
3. **Dashboard** - User profile, stats, recent duels
4. **Duel Matchmaking** - Queue for finding opponents
5. **Duel Room** - Live quiz battle interface
6. **Leaderboard** - Global rankings with filters
7. **Visualizations** - Bubble Sort, Linear Search, Binary Search
8. **Admin Dashboard** - User/challenge management (template)

### ✅ Components
- **Navbar** - Navigation with user menu
- **DuelCard** - Reusable duel display
- **QuestionCard** - Quiz question with options
- **LeaderboardTable** - Ranked player list

### ✅ Real-time Features
- Instant matchmaking queue
- Live opponent matching
- Real-time question delivery
- Score synchronization
- Automatic duel completion

### ✅ Visualizations
- **Bubble Sort** - Animated step-by-step sorting
- **Linear Search** - Sequential search demo
- **Binary Search** - Divide-and-conquer search

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout

### Users
- `GET /api/users/profile` - Get user info
- `PUT /api/users/profile` - Update profile
- `GET /api/users/leaderboard` - Get top players
- `GET /api/users/:userId/stats` - Get stats
- `GET /api/users/:userId/duels` - Get history

### Content
- `GET /api/questions` - Get quiz questions
- `GET /api/duels/leaderboard` - Get duel stats

### Socket.io Events
- `duel:joinQueue` - Join matchmaking
- `duel:leaveQueue` - Exit queue
- `duel:matched` - Opponent found
- `duel:submitAnswer` - Answer submission
- `duel:scoreUpdate` - Score broadcast
- `duel:complete` - Duel finished

## 📊 Demo Data

**Pre-loaded Content:**
- 10 competitive programming questions
- 1 demo user account
- Scoreboard with rankings

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcryptjs
- CORS protection
- Protected API routes
- Token-based Socket.io auth

## 🎯 Development Workflow

1. **Frontend** (`npm run dev`) - Hot reload enabled
2. **Backend** (`npm run dev`) - Auto-restart on changes
3. **Browser** - http://localhost:3000

Changes to code are automatically reflected!

## 📈 Future Enhancements

- [ ] MongoDB database integration
- [ ] Email verification
- [ ] Password reset flow
- [ ] User achievements/badges
- [ ] Difficulty levels for duels
- [ ] Comments/discussion forum
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard
- [ ] Payment system (premium features)
- [ ] AI opponent system

## 🧪 Testing

### Backend API
```bash
# Test health check
curl http://localhost:5000/api/health

# Test login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@rankup.com","password":"password123"}'

# Get leaderboard
curl http://localhost:5000/api/users/leaderboard
```

### Frontend
- Open DevTools → Network tab
- Use Redux DevTools browser extension (when Redux added)
- Check Socket.io messages in Network → WS tab

## 📝 Documentation

- [Backend README](backend/README.md) - Backend setup & API docs
- [Backend Quick Start](backend/QUICK_START.md) - Quick guide
- [Frontend README](frontend/README.md) - Frontend setup
- [Frontend Quick Start](frontend/QUICK_START.md) - Quick guide

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Use different port
PORT=5001 npm run dev
VITE_PORT=3001 npm run dev
```

### Socket.io Connection Failed
- Check if backend is running on http://localhost:5000
- Verify frontend is at http://localhost:3000
- Check browser console for CORS errors

### API Calls Failing
- Backend must be running first
- Check .env files for correct URLs
- Verify JWT token is valid

### Hot Reload Not Working
- Restart the dev server
- Check 5173, 3000, 5000 ports aren't in use

## 📬 MongoDB Migration (Example)

```javascript
// Install: npm install mongoose
import mongoose from 'mongoose'

connect to database, etc
// Then replace in-memory arrays with MongoDB models
```

## 📜 License

MIT

## 👨‍💻 Author

RankUp Development Team

---

**Ready to rank up your learning? 🚀**

Start with: `npm install` → `npm run dev` in both folders, then open http://localhost:3000
