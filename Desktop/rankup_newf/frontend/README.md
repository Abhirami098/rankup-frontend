# RankUp Frontend

🎮 **RankUp** - A gamified competitive e-learning platform built with React, Tailwind CSS, Framer Motion, and Socket.io.

## 🚀 Features

- **Real-time 1v1 Quiz Duels** - Compete against other players in real-time
- **Live Leaderboard** - Track your ranking among all players
- **Interactive Algorithm Visualizations** - Learn sorting and searching algorithms
- **User Authentication** - Secure JWT-based authentication
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Dark Gaming Theme** - Beautiful neon-inspired UI
- **Real-time Communication** - Socket.io for instant updates

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

## 🛠️ Installation

1. **Clone or Extract the project**
   ```bash
   cd rankup_newf/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env.local
   ```

4. **Configure environment variables** (optional)
   - Edit `.env.local` to match your backend server URLs
   - Default is `http://localhost:5000`

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```
The application will open at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── DuelCard.jsx
│   │   ├── QuestionCard.jsx
│   │   └── LeaderboardTable.jsx
│   ├── pages/               # Page components
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── DuelMatchmaking.jsx
│   │   ├── DuelRoom.jsx
│   │   ├── Leaderboard.jsx
│   │   ├── Visualizations.jsx
│   │   └── AdminDashboard.jsx
│   ├── visualizations/      # Algorithm visualization modules
│   │   ├── BubbleSort.jsx
│   │   ├── LinearSearch.jsx
│   │   └── BinarySearch.jsx
│   ├── context/             # React Context providers
│   │   ├── AuthContext.jsx
│   │   └── SocketContext.jsx
│   ├── services/            # API and Socket.io services
│   │   ├── api.js
│   │   └── socket.js
│   ├── App.jsx              # Main app component with routing
│   ├── main.jsx             # React DOM entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # HTML entry point
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
├── package.json             # Dependencies
└── .env.example             # Environment variables template
```

## 🎨 Technologies Used

### Frontend Framework
- **React 18** - UI library
- **React Router v6** - Client-side routing

### Styling
- **Tailwind CSS 3** - Utility-first CSS framework
- **Framer Motion** - Advanced animations

### API Communication
- **Axios** - HTTP client for API calls
- **Socket.io Client** - Real-time bidirectional communication

### Development Tools
- **Vite** - Fast build tool and dev server
- **PostCSS** - CSS transformations

### UI Components
- **Lucide React** - Icon library

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:

1. Users register/login via the auth pages
2. JWT token is stored in localStorage
3. Token is automatically included in API request headers
4. Protected routes check authentication status
5. Socket.io connections include auth token

### Sample Login Credentials (Demo)
```
Email: demo@rankup.com
Password: password123
```

## 🎮 Features Breakdown

### 1. **Authentication Pages**
- Login with email and password
- User registration with validation
- JWT token management
- Form validation and error handling

### 2. **Dashboard**
- User statistics (rank, score, skill level)
- Recent duel history
- Quick action buttons
- Skill level tracking

### 3. **Duel Matchmaking**
- Join matchmaking queue
- Real-time opponent matching via Socket.io
- Waiting room interface
- Opponent information display

### 4. **Duel Room**
- Real-time question display
- Multiple-choice answers
- Timer countdown for each question
- Live scoreboard with opponent
- Answer submission and instant feedback
- Duel completion with results

### 5. **Leaderboard**
- Top 10 players globally
- Filterable by time range and category
- User titles and skill levels
- Player statistics
- Ranking visualization

### 6. **Algorithm Visualizations**
- **Bubble Sort** - Step-by-step sorting animation
- **Linear Search** - Sequential search visualization
- **Binary Search** - Divide-and-conquer search
- Interactive controls (play, pause, reset, speed)
- Time complexity information
- Algorithm explanations

### 7. **Admin Dashboard**
- User management (CRUD)
- Question management
- Duel history tracking
- Visualization management
- Search and filter capabilities

## 🔗 API Integration

The frontend communicates with the backend via:

### REST API Endpoints
- `/api/auth/*` - Authentication
- `/api/users/*` - User profiles and stats
- `/api/duels/*` - Duel operations
- `/api/questions/*` - Quiz questions
- `/api/visualizations/*` - Algorithm data
- `/api/admin/*` - Admin operations

### Socket.io Events
- `duel:join-queue` - Join matchmaking queue
- `duel:matched` - Opponent found
- `duel:question` - Question broadcast
- `duel:answer-submit` - Submit answer
- `duel:score-update` - Score updates
- `duel:complete` - Duel completion

## 🎨 Styling & Theme

### Color Palette
- **Primary**: Dark Navy (#0f172a)
- **Secondary**: Dark Slate (#1e293b)
- **Accent**: Cyan (#00f0ff)
- **Neon Colors**: Purple, Pink, Green, Yellow

### Components
- Glass-morphism effect for cards
- Neon glowing text effects
- Smooth animations with Framer Motion
- Responsive grid layouts
- Custom scrollbar styling

## 🔧 Configuration

### Vite Configuration
- Dev server on port 3000
- Auto-open browser on start
- HMR enabled for hot reload

### Tailwind CSS
- Dark mode enabled
- Extended with custom colors and shadows
- Custom animations defined

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Vercel auto-builds and deploys on push

### Deploy to Netlify
1. Run `npm run build`
2. Drag `dist` folder to Netlify
3. Configure Netlify to run `npm run build` as build command

### Deploy to Custom Server
1. Build the project: `npm run build`
2. Copy `dist` folder contents to web server
3. Configure web server to serve index.html for all routes
4. Update `.env.local` with production API URL

## 📝 Environment Setup

Create `.env.local` in the frontend root:

```env
VITE_API_URL=http://your-backend-url/api
VITE_SOCKET_URL=http://your-backend-url
```

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Change port in vite.config.js or use:
npm run dev -- --port 3001
```

### API Connection Issues
- Verify backend is running
- Check `.env.local` API URLs
- Check CORS settings on backend
- Open browser console for error details

### Socket.io Connection Failed
- Verify WebSocket support
- Check Socket.io server URL in environment
- Ensure backend Socket.io is configured

### Styling Issues
- Clear node_modules: `rm -rf node_modules && npm install`
- Rebuild Tailwind: `npm run build`
- Check tailwind.config.js

## 📞 Support

For issues or questions:
1. Check the console (F12 → Console tab)
2. Review error messages in network tab
3. Verify backend is running
4. Check environment variables

## 📄 License

This project is part of the RankUp platform.

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Framer Motion Guide](https://www.framer.com/motion/)
- [Socket.io Documentation](https://socket.io/docs/)
- [Axios Guide](https://axios-http.com/)

---

Built with ⚡ for competitive learners
