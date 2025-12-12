# InstaCam Backend Server

Backend API server for InstaCam React Native application. Provides dynamic filter configurations for image processing.

## Features

- ✅ RESTful API for filter configurations
- ✅ 28 Instagram-style filters
- ✅ CORS enabled for React Native
- ✅ Security headers with Helmet
- ✅ Response compression
- ✅ Health check endpoint
- ✅ Ready for Render deployment

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware
- **Compression** - Response compression

## Installation

```bash
cd server
npm install
```

## Environment Setup

Create a `.env` file in the server directory:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```
PORT=3000
NODE_ENV=development
ALLOWED_ORIGINS=*
```

## Running Locally

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Health Check

```
GET /health
```

Response:
```json
{
  "status": "OK",
  "message": "InstaCam Backend Server is running",
  "timestamp": "2025-12-12T15:13:30.000Z"
}
```

### Get All Filters

```
GET /api/filters
```

Response:
```json
{
  "success": true,
  "count": 28,
  "data": [
    {
      "id": "nashville",
      "name": "Nashville",
      "type": "instagram",
      "parameters": {
        "warmth": 1.2,
        "brightness": 1.1,
        "contrast": 1.2,
        "saturation": 1.3
      }
    },
    ...
  ]
}
```

### Get Filter by ID

```
GET /api/filters/:id
```

Example: `GET /api/filters/nashville`

Response:
```json
{
  "success": true,
  "data": {
    "id": "nashville",
    "name": "Nashville",
    "type": "instagram",
    "parameters": {
      "warmth": 1.2,
      "brightness": 1.1,
      "contrast": 1.2,
      "saturation": 1.3
    }
  }
}
```

## Available Filters

The API provides 28 filters:

1. Original
2. Black & White
3. Sepia
4. Vintage
5. Warm
6. Cool
7. HDR
8. Fade
9. Bright Pop
10. Nashville
11. Valencia
12. X-Pro II
13. Lo-Fi
14. Earlybird
15. Sutro
16. Toaster
17. Brannan
18. Inkwell
19. Walden
20. Hefe
21. Hudson
22. Mayfair
23. Sierra
24. Willow
25. Rise
26. Amaro
27. Clarendon
28. Gingham

## Deployment to Render

### Step 1: Push to GitHub

Ensure your code is pushed to a GitHub repository.

### Step 2: Create New Web Service on Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Select the repository containing this project

### Step 3: Configure Service

- **Name**: `instacam-backend`
- **Root Directory**: `server`
- **Environment**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Instance Type**: `Free`

### Step 4: Environment Variables

Add these environment variables in Render:

- `NODE_ENV`: `production`
- `PORT`: (Leave empty, Render will set automatically)

### Step 5: Deploy

Click "Create Web Service" and wait for deployment to complete.

### Step 6: Get Your API URL

After deployment, Render will provide a URL like:
```
https://instacam-backend.onrender.com
```

Use this URL in your React Native app's API configuration.

## Testing the Deployed API

```bash
# Health check
curl https://your-app.onrender.com/health

# Get all filters
curl https://your-app.onrender.com/api/filters

# Get specific filter
curl https://your-app.onrender.com/api/filters/nashville
```

## Project Structure

```
server/
├── index.js              # Main server file
├── package.json          # Dependencies
├── .env.example          # Environment variables template
├── routes/
│   └── filters.js        # Filter API routes
└── data/
    └── filters.json      # Filter configurations
```

## Adding New Filters

To add new filters, edit `data/filters.json`:

```json
{
  "id": "new-filter",
  "name": "New Filter",
  "type": "custom",
  "parameters": {
    "brightness": 1.2,
    "contrast": 1.1,
    "saturation": 1.0
  }
}
```

The React Native app will automatically fetch and use the new filter.

## License

MIT
