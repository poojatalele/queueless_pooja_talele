# QueueLess Frontend

React Native (Expo) mobile application for QueueLess Token & Appointment Management System.

## Tech Stack

- React Native (Expo)
- Expo Router (file-based routing)
- Redux Toolkit (state management)
- AsyncStorage (local storage)
- Axios (API calls)

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Update `.env` with your backend API URL:
```
API_BASE_URL=http://localhost:5000/api
```

Note: For Android emulator, use `http://10.0.2.2:5000/api`
For physical device, use your computer's IP address

4. Start the development server:
```bash
npm start
```

5. Run on your device:
- Scan QR code with Expo Go app (iOS/Android)
- Press `a` for Android emulator
- Press `i` for iOS simulator

## Project Structure

```
frontend/
├── app/                    # File-based routing
│   ├── (user)/            # User screens
│   │   ├── services.js    # View and book services
│   │   └── my-token.js    # View active token
│   ├── (admin)/           # Admin screens
│   │   ├── services.js    # View all services
│   │   ├── create-service.js  # Create new service
│   │   └── queue.js       # Manage queue
│   ├── _layout.js         # Root layout
│   ├── index.js           # Landing/redirect
│   ├── login.js           # Login screen
│   └── signup.js          # Signup screen
├── components/            # Reusable components
│   ├── Button.js
│   ├── Input.js
│   ├── ServiceCard.js
│   ├── TokenCard.js
│   └── QueueItem.js
├── store/                 # Redux store
│   ├── index.js
│   ├── authSlice.js
│   └── tokenSlice.js
└── utils/                 # Utilities
    ├── api.js             # Axios instance
    └── storage.js         # AsyncStorage helpers
```

## Screens

### Authentication
- **Login**: Email/password login
- **Signup**: User registration

### User Screens
- **Services**: List of available services with book token button
- **My Token**: View active token with:
  - Token number
  - Current token being served
  - People ahead in queue
  - Estimated wait time
  - Cancel button

### Admin Screens
- **Services**: View all created services
- **Create Service**: Form to create new service
- **Queue**: Manage queue for selected service
  - View all tokens
  - Call next token
  - Skip tokens

## Features

- JWT authentication with AsyncStorage persistence
- Role-based navigation (User/Admin)
- Real-time queue status
- Pull-to-refresh on all list screens
- Error handling with user-friendly alerts
- Clean, modern UI with normal CSS (StyleSheet)

## State Management

Redux Toolkit is used for global state:
- **authSlice**: User authentication state
- **tokenSlice**: Services and token data

## API Integration

All API calls are made through the `utils/api.js` axios instance which:
- Automatically adds JWT token to requests
- Handles error responses
- Provides consistent error messages
