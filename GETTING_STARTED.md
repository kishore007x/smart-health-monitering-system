# Getting Started Guide

## Quick Start (5 minutes)

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..

# Install backend dependencies
cd backend
npm install
cd ..
```

### 2. Compile C Programs

On Windows, ensure you have a C compiler (MinGW or Visual Studio):

```bash
cd backend/src/c-modules

# Using GCC (MinGW)
gcc -o bin/health_analyzer.exe health_analyzer.c

# Or using Visual C++
cl health_analyzer.c /Fe:bin\health_analyzer.exe

cd ../../..
```

### 3. Start Development Servers

```bash
# Start both frontend and backend
npm run dev
```

Or run individually:

```bash
# Terminal 1 - Frontend (port 3000)
npm run dev:frontend

# Terminal 2 - Backend (port 5000)
npm run dev:backend
```

### 4. Open in Browser

Navigate to: **http://localhost:3000**

## Detailed Setup

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Environment variables are pre-configured in .env.local
# To change API URL, edit: frontend/.env.local

# Start dev server
npm run dev
# Frontend runs on http://localhost:3000
```

**Frontend Structure**:
```
frontend/
├── app/
│   ├── page.tsx          # Home page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── modules/          # Feature modules
│   │   ├── dashboard/
│   │   ├── vitals/
│   │   ├── predictions/
│   │   └── alerts/
│   └── common/           # Shared components
├── hooks/                # Custom React hooks
├── services/             # API client
├── tsconfig.json
├── next.config.js
└── package.json
```

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
cp .env.example .env

# Build C programs
cd src/c-modules
mkdir -p bin
gcc -o bin/health_analyzer.exe health_analyzer.c
cd ../../..

# Start dev server
npm run dev
# Backend runs on http://localhost:5000
```

**Backend Structure**:
```
backend/
├── src/
│   ├── modules/
│   │   ├── patients/     # Patient management
│   │   │   ├── routes.ts
│   │   │   ├── controller.ts
│   │   │   ├── service.ts
│   │   │   └── repository.ts
│   │   ├── vitals/       # Vital signs
│   │   ├── predictions/  # Predictions
│   │   ├── alerts/       # Alerts
│   │   └── c-modules/    # C integration
│   └── index.ts          # Express server
├── c-modules/
│   └── health_analyzer.c # C program
├── tsconfig.json
└── package.json
```

## Available Scripts

### Root Commands
```bash
npm run dev              # Start both frontend and backend
npm run dev:frontend    # Start frontend only
npm run dev:backend     # Start backend only
npm run build           # Build both frontend and backend
npm run build:frontend  # Build frontend only
npm run build:backend   # Build backend only
npm start               # Start production servers
npm start:frontend      # Start production frontend
npm start:backend       # Start production backend
```

### Frontend-specific Commands
```bash
cd frontend
npm run dev             # Start development server (port 3000)
npm run build           # Build for production
npm start               # Start production server
npm run lint            # Run ESLint
```

### Backend-specific Commands
```bash
cd backend
npm run dev             # Start with nodemon (auto-reload)
npm run build           # Compile TypeScript to JavaScript
npm start               # Start compiled server (port 5000)
npm run build:c         # Rebuild C programs
```

## API Testing

### Using cURL

```bash
# Get all patients
curl http://localhost:5000/api/patients

# Get latest vitals
curl http://localhost:5000/api/vitals/latest

# Generate predictions
curl -X POST http://localhost:5000/api/predictions/generate \
  -H "Content-Type: application/json" \
  -d '{
    "heartRate": 75,
    "bloodPressure": "120/80",
    "temperature": 37.5,
    "spO2": 98
  }'

# Get alerts
curl http://localhost:5000/api/alerts
```

### Using Postman/Insomnia

1. Import the API endpoints into your REST client
2. Test each module's endpoints
3. Monitor responses in real-time

## Troubleshooting

### C Program Won't Compile

**Windows - Using GCC (MinGW)**:
```bash
gcc --version  # Verify GCC is installed

cd backend/src/c-modules
gcc -o bin/health_analyzer.exe health_analyzer.c
```

**Windows - Using Visual C++**:
```bash
cl health_analyzer.c /Fe:bin\health_analyzer.exe
```

### Port Already in Use

```bash
# Frontend (port 3000)
# Change in next.config.js or use: npm run dev -- -p 3001

# Backend (port 5000)
# Change PORT in backend/.env or backend/package.json
```

### CORS Errors

Ensure backend is running and `NEXT_PUBLIC_API_URL` is correctly set in `frontend/.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Modules Not Found

```bash
# Reinstall dependencies
rm -rf node_modules frontend/node_modules backend/node_modules
npm install
npm install -w frontend
npm install -w backend
```

## Stopping Servers

**If running with `npm run dev`:**
- Press `Ctrl+C` in the terminal

**If running separately:**
- Press `Ctrl+C` in each terminal

## Next Steps

After setup:

1. **Explore the Dashboard**: Open http://localhost:3000
2. **Review Sample Data**: Check the vitals and alerts
3. **Test API**: Use the provided cURL commands
4. **Add New Features**: Follow the modular architecture
5. **Connect Database**: Replace in-memory storage with PostgreSQL/MongoDB

## Production Deployment

### Frontend (Vercel recommended)

```bash
cd frontend
npm run build
npm start
```

### Backend (Heroku/Railway recommended)

```bash
cd backend
npm run build
npm start
```

See README.md for full documentation.
