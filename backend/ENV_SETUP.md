# Environment Variables Setup

This guide explains how to set up the environment variables for your Collab AI Platform backend.

## Required Environment Variables

### 1. Server Configuration
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment mode (development/production)

### 2. Database Configuration
- `MONGO_URI`: MongoDB connection string
  - Local: `mongodb://localhost:27017/collab-ai-platform`
  - Atlas: `mongodb+srv://username:password@cluster.mongodb.net/collab-ai-platform?retryWrites=true&w=majority`

### 3. Authentication
- `JWT_SECRET`: Secret key for JWT token signing
- `JWT_EXPIRES_IN`: JWT token expiration time (default: 7d)

### 4. AI Integration
- `OPENAI_API_KEY`: Your OpenAI API key for AI features

### 5. CORS Configuration
- `CORS_ORIGINS`: Comma-separated list of allowed origins

## Setup Instructions

1. **Copy the example file:**
   ```bash
   cp env.example .env
   ```

2. **Edit the .env file** with your actual values:
   ```bash
   # For local development
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb://localhost:27017/collab-ai-platform
   JWT_SECRET=your-actual-secret-key-here
   OPENAI_API_KEY=sk-your-openai-key-here
   ```

3. **For production:**
   - Change `NODE_ENV` to `production`
   - Use a strong, unique `JWT_SECRET`
   - Update `CORS_ORIGINS` to your domain
   - Use MongoDB Atlas or production database

## Security Notes

- **Never commit your .env file** to version control
- **Use strong, unique secrets** for JWT_SECRET in production
- **Rotate API keys** regularly
- **Limit CORS origins** to only necessary domains in production

## Dependencies Used

Based on your `package.json`, the backend uses:
- `dotenv` for environment variable loading
- `mongoose` for MongoDB connection
- `jsonwebtoken` for JWT authentication
- `openai` for AI integration
- `socket.io` for real-time features
- `cors` for cross-origin requests
- `bcryptjs` for password hashing

## Testing Your Setup

After setting up your `.env` file, test the connection:

```bash
cd backend
npm install
npm start
```

You should see:
- ✅ MongoDB Connected
- 🚀 Server running on port 5000
- �� Socket.IO enabled
