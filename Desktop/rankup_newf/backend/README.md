# RankUp Backend

Node.js/Express backend for the RankUp gamified competitive learning platform with real-time Socket.io support.

## Features

- ✅ User Authentication (JWT)
- ✅ User Registration & Login
- ✅ Real-time Matchmaking Queue
- ✅ Live Duel System with Socket.io
- ✅ Leaderboard & Rankings
- ✅ Question Bank with Categories
- ✅ User Profile Management
- ✅ Duel History Tracking
- ✅ Score & Win Rate Tracking

## Tech Stack

- **Framework:** Express.js 4.18
- **Real-time:** Socket.io 4.5
- **Authentication:** JWT (jsonwebtoken 9.1)
- **Password Hashing:** bcryptjs 2.4
- **Environment:** dotenv 16.3
- **Core:** Node.js (ES Modules)

## Installation

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
# .env file is pre-created with defaults
# Change JWT_SECRET in production
```

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000` (or your configured PORT)

## API Endpoints

### Authentication

#### Register
```
POST /api/auth/register
Body: { username, email, password }
Response: { token, user }
```

#### Login
```
POST /api/auth/login
Body: { email, password }
Response: { token, user }
```

#### Logout
```
POST /api/auth/logout
Headers: Authorization: Bearer {token}
```

### Users

#### Get Profile
```
GET /api/users/profile
Headers: Authorization: Bearer {token}
```

#### Update Profile
```
PUT /api/users/profile
Headers: Authorization: Bearer {token}
Body: { username?, email? }
```

#### Get Leaderboard
```
GET /api/users/leaderboard?limit=10
```

#### Get User Stats
```
GET /api/users/:userId/stats
```

#### Get Duel History
```
GET /api/users/:userId/duels
```

### Questions

#### Get Questions
```
GET /api/questions?limit=10
```

### Leaderboard

#### Get Duel Leaderboard
```
GET /api/duels/leaderboard
```

## Socket.io Events

### Client → Server

#### Join Matchmaking Queue
```javascript
socket.emit('duel:joinQueue')
```

#### Leave Matchmaking Queue
```javascript
socket.emit('duel:leaveQueue')
```

#### Get Duel Room Data
```javascript
socket.emit('duel:getRoom', duelId, (roomData) => {
  // Handle room data
})
```

#### Submit Answer
```javascript
socket.emit('duel:submitAnswer', duelId, answerIndex)
```

### Server → Client

#### Queue Joined
```javascript
socket.on('duel:queueJoined', { message })
```

#### Match Found
```javascript
socket.on('duel:matched', { duelId, opponent })
```

#### Score Updated
```javascript
socket.on('duel:scoreUpdate', { player1Score, player2Score })
```

#### Next Question
```javascript
socket.on('duel:nextQuestion', { question, questionIndex, totalQuestions })
```

#### Duel Complete
```javascript
socket.on('duel:complete', { winner, player1Score, player2Score })
```

#### Queue Left
```javascript
socket.on('duel:queueLeft', { message })
```

## Project Structure

```
backend/
├── server.js              # Main server file (all-in-one)
├── package.json           # Dependencies & scripts
├── .env                   # Environment variables
├── .gitignore             # Git ignore rules
└── README.md              # Documentation
```

## Demo Credentials

For testing purposes, the following account is pre-seeded:

**Email:** demo@rankup.com  
**Password:** password123

## Default Test Data

- **10 Pre-loaded Questions** across categories:
  - Algorithms
  - Data Structures
  - JavaScript
  - React

- **1 Demo User** with sample stats for testing leaderboard

## Database

Currently uses **in-memory storage** for rapid development. For production, integrate with MongoDB or PostgreSQL:

```javascript
// Replace the users/duels/matchmakingQueue arrays with database calls
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `NODE_ENV` | development | Environment mode |
| `PORT` | 5000 | Server port |
| `JWT_SECRET` | (unsafe default) | JWT signing secret - **CHANGE IN PRODUCTION** |
| `CORS_ORIGIN` | http://localhost:3000 | Frontend URL for CORS |

## Security Notes

⚠️ **Important for Production:**
- Change `JWT_SECRET` to a strong random string
- Use HTTPS instead of HTTP
- Implement rate limiting
- Add input validation
- Use real database with proper indexing
- Add password reset functionality
- Implement refresh tokens
- Add email verification

## Troubleshooting

### Server won't start
- Check if port 5000 is already in use: `netstat -an | find ":5000"`
- Try a different port: `PORT=5001 npm run dev`

### CORS errors
- Ensure `CORS_ORIGIN` matches your frontend URL
- Check browser console for exact error

### Socket.io not connecting
- Verify both frontend and backend are running
- Check that frontend is sending valid JWT token
- Look at browser console and server logs

### Database errors
- When moving to real database, ensure connection string is correct
- Test database connection before starting app

## Frontend Integration

The frontend at `../frontend` is already configured to connect to this backend:

```javascript
// Frontend uses these endpoints
const API_BASE_URL = 'http://localhost:5000/api'
const SOCKET_URL = 'http://localhost:5000'
```

## Next Steps

1. ✅ Run `npm install` in backend folder
2. ✅ Run `npm run dev` to start server
3. ✅ Frontend already configured to connect
4. ✅ Test with demo credentials
5. 📋 Optional: Integrate with MongoDB for persistence

## License

MIT
