# RankUp Frontend - Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1️⃣ Install Dependencies
```bash
cd frontend
npm install
```

### 2️⃣ Start Development Server
```bash
npm run dev
```

### 3️⃣ Open in Browser
Navigate to `http://localhost:3000`

## 🔑 Demo Login

```
Email: demo@rankup.com
Password: password123
```

## 📦 What's Included

✅ **Pages**
- Login/Register authentication
- Dashboard with stats
- Duel Matchmaking with Socket.io
- Real-time Duel Room
- Global Leaderboard
- Algorithm Visualizations (Bubble Sort, Linear Search, Binary Search)
- Admin Dashboard

✅ **Components**
- Navbar with responsive menu
- DuelCard
- QuestionCard with answer validation
- LeaderboardTable

✅ **Features**
- JWT authentication
- Real-time Socket.io communication
- Tailwind CSS dark theme
- Framer Motion animations
- Axios API integration
- React Router navigation
- Form validation
- Loading states
- Error handling

## 🎮 Feature Descriptions

### Authentication
- Email/password login & registration
- JWT token storage
- Protected routes
- Logout functionality

### Dashboard
- User profile info
- Statistics display
- Recent duel history
- Quick action buttons

### Duel Matchmaking
- Queue system
- Real-time opponent matching
- Waiting room interface
- Match countdown

### Duel Room
- Live quiz questions
- Timer countdown
- Real-time scoreboard
- Instant feedback
- Duel results

### Leaderboard
- Top 10 players
- Filterable rankings
- User titles (Beginner/Scholar/Expert/Master)
- Statistics display

### Visualizations
- **Bubble Sort**: Sorting algorithm animation
- **Linear Search**: Sequential search animation
- **Binary Search**: Divide-and-conquer search
- Each with: Play/Pause/Reset, Speed control, Time complexity display

### Admin Dashboard
- User management
- Question management
- Duel history
- Search & filter

## 🎨 Design Highlights

- **Dark Gaming Theme** with neon colors
- **Glass-morphism** card effects
- **Smooth animations** with Framer Motion
- **Fully responsive** (mobile, tablet, desktop)
- **Accessibility** considerations

## 📁 Key Files

```
src/
├── App.jsx                 # Main app with routing
├── context/
│   ├── AuthContext.jsx    # Authentication state
│   └── SocketContext.jsx  # Real-time communication
├── services/
│   ├── api.js             # Axios API client
│   └── socket.js          # Socket.io configuration
├── pages/                 # All page components
├── components/            # Reusable components
├── visualizations/        # Algorithm visualizations
└── index.css             # Global styles
```

## 🔧 Environment Setup

Create `.env.local`:
```
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

## 🚀 Build & Deploy

```bash
# Build for production
npm run build

# Preview build
npm run preview
```

Files in `dist/` folder are ready for deployment to:
- Vercel
- Netlify
- Any static hosting service
- Your own server

## 💡 Usage Tips

1. **Login first** with demo credentials
2. **Explore Dashboard** to see your profile
3. **Try Matchmaking** to experience Socket.io (needs backend running)
4. **View Leaderboard** to see top players
5. **Try Visualizations** to learn algorithms
6. **Check Admin Dashboard** for management features

## ⚠️ Note

This is a **frontend-only** application. To use all features:
- You need a running **RankUp backend server**
- Backend should have Socket.io configured
- Backend API should be at the URL in `.env.local`

For mock data preview, the app works without backend on:
- Authentication pages (will fail on real submit)
- Dashboard (shows mock data)
- Leaderboard (shows mock data)
- Visualizations (fully functional)
- Admin Dashboard (shows mock data)

## 🎯 Next Steps

1. Review the code structure
2. Customize styling in `tailwind.config.js`
3. Modify components for your needs
4. Connect to your backend API
5. Deploy to production

## 📚 Resources

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Socket.io](https://socket.io/)
- [Axios](https://axios-http.com/)
- [React Router](https://reactrouter.com/)

## 🆘 Troubleshooting

**Port 3000 in use?**
```bash
npm run dev -- --port 3001
```

**Dependencies installation failed?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Tailwind styles not showing?**
```bash
npm run build
npm run dev
```

---

Happy coding! 🎮⚡
