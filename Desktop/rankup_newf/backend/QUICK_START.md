# Backend Quick Start

## 1️⃣ Install Dependencies

```bash
cd backend
npm install
```

This will install all required packages:
- express (web framework)
- socket.io (real-time communication)
- cors (cross-origin requests)
- jsonwebtoken (JWT authentication)
- bcryptjs (password hashing)
- dotenv (environment variables)
- nodemon (auto-restart on changes)

## 2️⃣ Start the Server

### Development Mode (Recommended)
```bash
npm run dev
```
This will start the server with auto-reload when you change files.

### Production Mode
```bash
npm start
```

## 3️⃣ Verify Server is Running

You should see output like:
```
🚀 RankUp Backend Server running on port 5000
📡 Environment: development
🔌 Socket.io enabled for real-time features
```

Check health: `curl http://localhost:5000/api/health`

## 4️⃣ Frontend Configuration

The frontend is **already configured** to use this backend:

- API Base URL: `http://localhost:5000/api`
- Socket.io URL: `http://localhost:5000`
- Frontend URL: `http://localhost:3000`

No changes needed! Just make sure both servers are running:
- Backend: `npm run dev` in `backend/` folder
- Frontend: `npm run dev` in `frontend/` folder

## 5️⃣ Test the API

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "demo@rankup.com",
    "password": "password123"
  }'
```

### Get Leaderboard
```bash
curl http://localhost:5000/api/users/leaderboard?limit=10
```

### Get Questions
```bash
curl http://localhost:5000/api/questions?limit=10
```

## 6️⃣ Features Ready to Use

✅ **Authentication**
- Register new users
- Login with email/password
- JWT token management

✅ **Real-time Matchmaking**
- Join/leave queue
- Automatic player matching
- Real-time notifications

✅ **Live Duel System**
- Real-time question broadcasting
- Score updates
- Automatic duel completion
- Winner determination

✅ **Leaderboard**
- Global rankings
- User statistics
- Duel history

✅ **User Management**
- Profile view/edit
- Stats tracking
- Win rate calculation

## 🔧 Configuration

Edit `.env` to customize:

```env
NODE_ENV=development      # development or production
PORT=5000                 # Server port
JWT_SECRET=your-secret    # Change in production!
CORS_ORIGIN=http://localhost:3000  # Frontend URL
```

## 📝 Demo Account

Email: `demo@rankup.com`  
Password: `password123`

## 🚀 Running Both Servers

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

Then open http://localhost:3000 in your browser!

## ❓ Issues?

**Port already in use?**
```bash
PORT=5001 npm run dev
```

**Need to see socket events?**
Check the terminal output for `console.log` statements showing real-time activity.

**Want to inspect requests?**
Install [REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) extension for VS Code.

That's it! Happy dueling! 🎮
