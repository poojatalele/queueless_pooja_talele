# QueueLess - Quick Setup Guide

## Prerequisites Check

Before starting, ensure you have:
- [ ] Node.js (v16 or higher) installed
- [ ] MongoDB installed and running (or MongoDB Atlas account)
- [ ] Expo Go app on your mobile device (for testing)

## Step-by-Step Setup

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Configure Backend Environment

```bash
# Copy the example file
cp .env.example .env

# Edit .env with your settings
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/queueless
# JWT_SECRET=your_secret_key_here
```

### 3. Start Backend Server

```bash
# Development mode with auto-reload
npm run dev

# You should see:
# Connected to MongoDB
# Server running on port 5000
```

### 4. Create Admin User (Optional)

Open a new terminal and run:

```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Admin User\",\"email\":\"admin@example.com\",\"password\":\"admin123\",\"role\":\"ADMIN\"}"
```

### 5. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 6. Configure Frontend Environment

```bash
# Copy the example file
cp .env.example .env

# Edit .env with your backend URL
# For local testing: API_BASE_URL=http://localhost:5000/api
# For Android emulator: API_BASE_URL=http://10.0.2.2:5000/api
# For physical device: API_BASE_URL=http://YOUR_IP:5000/api
```

### 7. Start Frontend

```bash
npm start

# Scan the QR code with Expo Go app
# Or press 'a' for Android emulator
# Or press 'i' for iOS simulator
```

## Testing the Application

### Test User Flow

1. **Sign Up**
   - Open the app
   - Click "Sign Up"
   - Enter name, email, password
   - You'll be logged in automatically

2. **Book a Token**
   - Go to Services tab
   - Click "Book Token" on any service
   - Go to "My Token" tab to see your token

3. **View Queue Status**
   - See your token number
   - Check current token being served
   - View people ahead and estimated wait time

4. **Cancel Token**
   - Click "Cancel Token" button
   - Confirm cancellation

### Test Admin Flow

1. **Login as Admin**
   - Use the admin credentials created earlier
   - Email: admin@example.com
   - Password: admin123

2. **Create a Service**
   - Go to "Create Service" tab
   - Enter service details
   - Click "Create Service"

3. **Manage Queue**
   - Go to "Queue" tab
   - Select a service from dropdown
   - Click "Call Next Token" to call the next person
   - Click "Skip" to skip a token

## Troubleshooting

### Backend Issues

**MongoDB Connection Failed**
```bash
# Make sure MongoDB is running
# Windows: Check Services
# Mac/Linux: sudo systemctl status mongod
```

**Port Already in Use**
```bash
# Change PORT in .env to a different port (e.g., 5001)
```

### Frontend Issues

**Cannot Connect to Backend**
```bash
# Check if backend is running
# Verify API_BASE_URL in .env
# For physical device, use your computer's IP address
# Find your IP: ipconfig (Windows) or ifconfig (Mac/Linux)
```

**Expo Go Not Loading**
```bash
# Clear Expo cache
expo start -c
```

## API Endpoints Reference

### Authentication
- POST `/api/auth/signup` - Register user
- POST `/api/auth/login` - Login user

### Services
- GET `/api/services` - List services
- POST `/api/services` - Create service (admin)

### Tokens
- POST `/api/tokens/book` - Book token
- GET `/api/tokens/my-token` - Get my token
- DELETE `/api/tokens/:id` - Cancel token
- GET `/api/tokens/queue/:serviceId` - Get queue (admin)
- PUT `/api/tokens/call-next/:serviceId` - Call next (admin)
- PUT `/api/tokens/skip/:tokenId` - Skip token (admin)

## Next Steps

1. Test all user features
2. Test all admin features
3. Review the code structure
4. Read the detailed documentation in README files
5. Take screenshots for documentation

## Support

For detailed documentation, see:
- Main README: `QueueLess/README.md`
- Backend README: `QueueLess/backend/README.md`
- Frontend README: `QueueLess/frontend/README.md`
- Walkthrough: Check the artifacts in `.gemini/antigravity/brain/`
