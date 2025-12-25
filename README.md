# QueueLess - Token & Appointment Management System

A complete token and appointment management system that allows users to book tokens remotely and track their turn, while admins manage the queue.

## 📋 Overview

QueueLess eliminates physical queues by providing a digital token system. Users can book tokens for services, view their position in the queue, and receive estimated wait times. Admins can manage services and efficiently handle the queue.

## 🛠 Tech Stack

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs for password hashing
- REST APIs

### Frontend
- React Native (Expo)
- Expo Router (file-based routing)
- Redux Toolkit (state management)
- AsyncStorage (local persistence)
- Axios (HTTP client)
- Normal CSS (StyleSheet)

## 📁 Project Structure

```
QueueLess/
├── backend/                # Node.js Express server
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── middleware/        # Auth & authorization
│   ├── utils/             # Helper functions
│   └── server.js          # Main server file
└── frontend/              # React Native Expo app
    ├── app/               # File-based routing
    ├── components/        # Reusable components
    ├── store/             # Redux store
    └── utils/             # API & storage utilities
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Expo Go app (for mobile testing)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/queueless
JWT_SECRET=your_secret_key_here
```

5. Start the server:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with backend URL:
```
API_BASE_URL=http://localhost:5000/api
```

Note: 
- For Android emulator: `http://10.0.2.2:5000/api`
- For physical device: Use your computer's IP address

5. Start Expo:
```bash
npm start
```

6. Run on device:
- Scan QR code with Expo Go app
- Press `a` for Android emulator
- Press `i` for iOS simulator

## 📱 Features

### User Features
- ✅ Sign up / Login
- ✅ View available services
- ✅ Book token for a service
- ✅ View current token number
- ✅ See estimated wait time
- ✅ Track queue position
- ✅ Cancel token
- ✅ One active token per service per day

### Admin Features
- ✅ Create services
- ✅ View all services
- ✅ View queue for each service
- ✅ Call next token
- ✅ Skip tokens
- ✅ Real-time queue management

## 🔐 Authentication

- JWT-based authentication
- Role-based access control (USER/ADMIN)
- Secure password hashing with bcryptjs
- Token persistence with AsyncStorage

## 📊 Database Models

### User
- name, email, password (hashed), role (USER/ADMIN)

### Service
- name, description, avgServiceTimeMinutes, isActive

### Token
- userId, serviceId, tokenNumber, status, date
- Status: BOOKED → CALLED → COMPLETED (or SKIPPED/CANCELLED)

### Counter
- Atomic token number generation per service per day

## 🎯 Queue Logic

1. **Token Generation**: Atomic counter ensures unique token numbers per service per day
2. **One Token Rule**: Users can only have one active token per service per day
3. **Call Next**: Always selects the earliest BOOKED token
4. **Estimated Wait Time**: Calculated as (people ahead) × (avgServiceTimeMinutes)
5. **Status Flow**: BOOKED → CALLED → COMPLETED (or SKIPPED/CANCELLED)

## 📡 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Services
- `GET /api/services` - List all services (public)
- `POST /api/services` - Create service (admin)

### Tokens
- `POST /api/tokens/book` - Book token (user)
- `GET /api/tokens/my-token` - Get active token (user)
- `DELETE /api/tokens/:id` - Cancel token (user)
- `GET /api/tokens/queue/:serviceId` - Get queue (admin)
- `PUT /api/tokens/call-next/:serviceId` - Call next (admin)
- `PUT /api/tokens/skip/:tokenId` - Skip token (admin)

## 🧪 Testing

### Create Admin User

To create an admin user, use the signup endpoint with role parameter:

```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "admin123",
    "role": "ADMIN"
  }'
```

### Test User Flow

1. Sign up as a regular user
2. Login
3. View available services
4. Book a token
5. Check "My Token" to see queue status
6. Cancel token if needed

### Test Admin Flow

1. Login as admin
2. Create a new service
3. View queue for the service
4. Call next token
5. Skip tokens as needed

## 🎨 Design Decisions

### Why Normal CSS (StyleSheet)?
- Better performance in React Native
- Type safety with StyleSheet.create()
- Follows React Native best practices
- No additional dependencies

### Why Redux Toolkit?
- Simplified state management
- Built-in best practices
- Easy to scale
- Excellent DevTools support

### Why Expo Router?
- File-based routing (similar to Next.js)
- Type-safe navigation
- Automatic deep linking
- Modern React Native standard

## 📝 Assumptions

1. **Date Handling**: Tokens are valid for the day they are booked (YYYY-MM-DD format)
2. **Service Time**: Average service time is used for ETA calculation
3. **Queue Order**: Tokens are called in order of token number (FIFO)
4. **Single Active Token**: Users can only have one active token per service per day
5. **Admin Creation**: Admins must be created via API (not through signup screen)
6. **Network**: Backend and frontend must be on the same network for mobile testing

## 🔧 Troubleshooting

### Backend Issues
- **MongoDB Connection Failed**: Ensure MongoDB is running
- **Port Already in Use**: Change PORT in .env file

### Frontend Issues
- **Cannot Connect to Backend**: 
  - Check API_BASE_URL in .env
  - Use correct IP for physical device
  - Ensure backend is running
- **Expo Go Not Loading**: Clear Expo cache with `expo start -c`

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Author

Built as a full-stack demonstration project following industry best practices.
