# Email Health Report - Setup Guide

## MongoDB Atlas Setup (Free Tier)

### Step 1: Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Try Free" and create an account (or sign in with Google)

### Step 2: Create a Cluster
1. After signing in, click "Build a Database"
2. Select **M0 FREE** tier (Shared)
3. Choose a cloud provider (AWS recommended) and region closest to you
4. Click "Create Cluster" (takes 1-3 minutes)

### Step 3: Setup Database Access
1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Enter a username (e.g., `emailhealthreport`)
5. Generate or enter a secure password (**save this!**)
6. Set privileges to "Read and write to any database"
7. Click "Add User"

### Step 4: Setup Network Access
1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. For development, click "Allow Access from Anywhere" (0.0.0.0/0)
   - For production, add your specific server IP
4. Click "Confirm"

### Step 5: Get Your Connection String
1. Go to "Database" in the left sidebar
2. Click "Connect" on your cluster
3. Select "Connect your application"
4. Copy the connection string (looks like):
   ```
   mongodb+srv://emailhealthreport:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<password>` with your actual password from Step 3

---

## Environment Setup

Create a `.env` file in the `emailhealthreport-main` folder:

```env
# Server Configuration
PORT=3001
NODE_ENV=development

# MongoDB Atlas Connection (paste your connection string here)
MONGODB_URI=mongodb+srv://emailhealthreport:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/emailhealthreport?retryWrites=true&w=majority

# Velocity API Configuration (for fetching email data)
VELOCITY_API_BASE=https://api.velocity.netcore.com
VELOCITY_API_KEY=your-velocity-api-key

# OpenAI API Key (for AI insights - optional for now)
OPENAI_API_KEY=sk-your-openai-api-key
```

---

## Running the Application

### Install Dependencies
```bash
cd emailhealthreport-main
npm install
```

### Start Development Servers

**Option 1: Run both frontend and backend together**
```bash
npm run dev:all
```

**Option 2: Run separately (in two terminals)**
```bash
# Terminal 1 - Frontend
npm run dev

# Terminal 2 - Backend
npm run dev:server
```

### Access the Application
- **Frontend Form**: http://localhost:8080
- **Sample Report**: http://localhost:8080/sample
- **API Health Check**: http://localhost:3001/api/health
- **Cache Stats**: http://localhost:3001/api/reports/cache/stats

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/reports/request` | Submit domain + days to generate report |
| GET | `/api/reports/:id` | Get report by ID |
| GET | `/api/reports/:id/status` | Check report processing status |
| GET | `/api/reports/cache/stats` | View API cache statistics |

### Example: Request a Report
```bash
curl -X POST http://localhost:3001/api/reports/request \
  -H "Content-Type: application/json" \
  -d '{"domain": "example.com", "days": 30}'
```

---

## How Caching Works

To minimize API costs, the system caches API responses in MongoDB:

1. **First Request**: Calls Velocity APIs → Stores response in `apicaches` collection → Generates report
2. **Subsequent Requests**: Checks cache first → Uses cached data if available (valid for 24 hours)

Cache is keyed by: `{apiName}:{domain}:{days}`

Example: `deliverability:example.com:30`

### Cache Statistics
Visit `/api/reports/cache/stats` to see:
- Total cached entries
- Entries per API
- Total cache hits (cost savings!)

---

## Database Collections

The MongoDB database will have these collections:

1. **reports** - Generated email health reports
2. **apicaches** - Cached API responses (to avoid duplicate calls)

---

## Troubleshooting

### "Cannot connect to MongoDB"
- Check your MONGODB_URI in `.env`
- Ensure your IP is whitelisted in MongoDB Atlas Network Access
- Verify username/password are correct

### "VELOCITY_API_KEY not configured"
- The app will use mock data for development
- Add your real API key when ready for production

### "Report stuck in processing"
- Check server logs for errors
- Ensure MongoDB is connected
- Check if OPENAI_API_KEY is set (optional, uses placeholder insights without it)
