# QueueLess Backend

Backend API for QueueLess Token & Appointment Management System.

## Tech Stack

- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs for password hashing

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB URI and JWT secret:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/queueless
JWT_SECRET=your_secret_key_here
```

4. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication

#### POST /api/auth/signup
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "USER" // Optional: "USER" or "ADMIN", defaults to "USER"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "USER"
  }
}
```

#### POST /api/auth/login
Login user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "USER"
  }
}
```

### Services

#### GET /api/services
Get all active services (public).

**Response:**
```json
{
  "services": [
    {
      "_id": "service_id",
      "name": "General Consultation",
      "description": "General medical consultation",
      "avgServiceTimeMinutes": 15,
      "isActive": true
    }
  ]
}
```

#### POST /api/services
Create a new service (admin only).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "name": "General Consultation",
  "description": "General medical consultation",
  "avgServiceTimeMinutes": 15
}
```

### Tokens

#### POST /api/tokens/book
Book a token for a service (user).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "serviceId": "service_id"
}
```

#### GET /api/tokens/my-token
Get user's active token with queue information (user).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "token": {
    "_id": "token_id",
    "tokenNumber": 5,
    "status": "BOOKED",
    "serviceId": {
      "name": "General Consultation",
      "avgServiceTimeMinutes": 15
    }
  },
  "currentTokenNumber": 3,
  "peopleAhead": 2,
  "estimatedWaitTime": 30
}
```

#### DELETE /api/tokens/:id
Cancel a token (user).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

#### GET /api/tokens/queue/:serviceId
Get queue for a service (admin).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

#### PUT /api/tokens/call-next/:serviceId
Call next token in queue (admin).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

#### PUT /api/tokens/skip/:tokenId
Skip a specific token (admin).

**Headers:**
```
Authorization: Bearer <jwt_token>
```

## Database Models

### User
- name: String
- email: String (unique)
- password: String (hashed)
- role: String (USER/ADMIN)

### Service
- name: String
- description: String
- avgServiceTimeMinutes: Number
- isActive: Boolean

### Token
- userId: ObjectId (ref: User)
- serviceId: ObjectId (ref: Service)
- tokenNumber: Number
- status: String (BOOKED/CALLED/SKIPPED/CANCELLED/COMPLETED)
- date: String (YYYY-MM-DD)

### Counter
- serviceId: ObjectId (ref: Service)
- date: String (YYYY-MM-DD)
- count: Number

## Queue Logic

1. Token numbers are generated atomically per service per day
2. Users can only have one active token per service per day
3. "Call next" always selects the earliest BOOKED token
4. Estimated wait time = (people ahead) × (avgServiceTimeMinutes)
5. Token statuses: BOOKED → CALLED → COMPLETED (or SKIPPED/CANCELLED)
