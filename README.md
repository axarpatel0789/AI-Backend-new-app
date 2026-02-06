# OpenRouter Backend API

A Node.js/Express backend that proxies OpenRouter API requests, keeping your API key secure and hidden from the Angular frontend.

## Features

- 🔐 **API Key Security**: OpenRouter API key stored server-side, never exposed to browser
- 🚀 **Simple Proxy**: Easy-to-use endpoints for Angular integration
- 📝 **Error Fixing**: AI-powered Angular error fixing via OpenRouter
- 🔧 **Easy Configuration**: Environment-based setup

## Prerequisites

- Node.js 14+ 
- npm or yarn
- OpenRouter API key (get it from https://openrouter.ai/keys)

## Installation

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install
```

## Configuration

1. Copy `.env.example` to `.env` (or edit the existing `.env` file)
2. Add your OpenRouter API key:

```env
OPENROUTER_API_KEY=sk-or-v1-your-api-key-here
PORT=3000
CORS_ORIGIN=http://localhost:4200
```

## Running the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### POST /api/fix-error
Get AI fix for an Angular error.

**Request Body:**
```json
{
  "error": "NG0303: Can't bind to 'undefinedDirective'",
  "codeContext": "<div *ngIf=\"user?.name\">{{ user.name }}</div>"
}
```

**Response:**
```json
{
  "choices": [
    {
      "message": {
        "content": "The fix code here..."
      }
    }
  ]
}
```

### GET /api/health
Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "service": "openrouter-backend"
}
```

### GET /api/models
List available OpenRouter models.

## Angular Integration

Update your Angular service to call the backend:

```typescript
// Before (direct OpenRouter call - insecure)
private apiUrl = 'https://openrouter.ai/api/v1/chat/completions';
private apiKey = 'sk-or-v1-...'; // ❌ Exposed in frontend!

// After (backend proxy - secure)
private backendUrl = 'http://localhost:3000/api';
```

## Security Benefits

1. **API Key Protection**: Your OpenRouter key is never sent to the client
2. **Centralized Control**: Easy to rotate keys or add rate limiting
3. **Request Validation**: Server-side validation before API calls
4. **CORS Control**: Only your Angular origin can access the API

## Troubleshooting

### CORS Errors
Make sure `CORS_ORIGIN` in `.env` matches your Angular dev server URL (default: `http://localhost:4200`)

### API Key Issues
- Verify your key is correctly set in `.env`
- Check key has sufficient credits at https://openrouter.ai/keys

### Connection Refused
- Ensure backend is running on port 3000
- Check no firewall is blocking the connection

## Project Structure

```
backend/
├── .env              # Environment variables (API keys)
├── package.json      # Dependencies and scripts
├── server.js         # Express server entry point
├── routes/
│   └── api.js        # API route handlers
└── services/
    └── openrouter.js # OpenRouter API integration
```

## License

MIT

