# Developer Quick Reference

## 🚀 First Time Setup (5 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Install frontend deps
cd frontend && npm install && cd ..

# 3. Install backend deps
cd backend && npm install && cd ..

# 4. Compile C program
cd backend/src/c-modules
mkdir bin
gcc -o bin/health_analyzer.exe health_analyzer.c
cd ../../..

# 5. Start development servers
npm run dev
```

## 📍 Important URLs

| What | URL |
|-----|-----|
| Frontend App | http://localhost:3000 |
| Backend API | http://localhost:5000 |
| Health Check | http://localhost:5000/health |

## 📂 File Locations Quick Lookup

### Frontend Components
| Module | Path |
|--------|------|
| Dashboard | `frontend/components/modules/dashboard/index.tsx` |
| Vitals | `frontend/components/modules/vitals/index.tsx` |
| Predictions | `frontend/components/modules/predictions/index.tsx` |
| Alerts | `frontend/components/modules/alerts/index.tsx` |
| Header | `frontend/components/common/Header.tsx` |

### Backend Modules
| Module | Path |
|--------|------|
| Patients | `backend/src/modules/patients/` |
| Vitals | `backend/src/modules/vitals/` |
| Predictions | `backend/src/modules/predictions/` |
| Alerts | `backend/src/modules/alerts/` |
| C Integration | `backend/src/modules/c-modules/` |

### Configuration Files
| File | Purpose |
|------|---------|
| `frontend/.env.local` | Frontend env vars |
| `backend/.env` | Backend env vars |
| `frontend/next.config.js` | Next.js config |
| `backend/tsconfig.json` | Backend TS config |

## 🔧 Common Commands

```bash
# Development
npm run dev              # Both services
npm run dev:frontend    # Frontend only
npm run dev:backend     # Backend only

# Building
npm run build           # Both services
npm run build:frontend  # Frontend only
npm run build:backend   # Backend only

# Production
npm start               # Both services
npm start:frontend      # Frontend only
npm start:backend       # Backend only
```

## 🔌 Backend Module Structure

Every module has this pattern:

```typescript
// routes.ts - Define endpoints
router.get('/', controller.getAll)

// controller.ts - Handle requests
async getAll(req, res) { ... }

// service.ts - Business logic
async getAll() { ... }

// repository.ts - Data access
async findAll() { ... }
```

## 📡 API Testing

### Using cURL

```bash
# Get patients
curl http://localhost:5000/api/patients

# Get latest vitals
curl http://localhost:5000/api/vitals/latest

# Generate prediction (POST)
curl -X POST http://localhost:5000/api/predictions/generate \
  -H "Content-Type: application/json" \
  -d '{"heartRate":75,"bloodPressure":"120/80","temperature":37.5,"spO2":98}'

# Get alerts
curl http://localhost:5000/api/alerts
```

## 🎨 Adding a New Frontend Component

1. Create component file
   ```bash
   touch frontend/components/modules/myfeature/index.tsx
   ```

2. Write component
   ```typescript
   'use client'
   
   export function MyFeatureModule() {
     return <div>My Feature</div>
   }
   ```

3. Import in dashboard
   ```typescript
   import { MyFeatureModule } from '@/components/modules/myfeature'
   ```

4. Add to JSX
   ```tsx
   <MyFeatureModule />
   ```

## 🔧 Adding a New Backend Module

1. Create module directory
   ```bash
   mkdir backend/src/modules/mymodule
   ```

2. Create files in order
   ```bash
   # repository.ts - Data access
   # service.ts - Business logic
   # controller.ts - Request handlers
   # routes.ts - Endpoint definitions
   ```

3. Register in `backend/src/index.ts`
   ```typescript
   import myRouter from './modules/mymodule/routes'
   app.use('/api/mymodule', myRouter)
   ```

## 🐛 Debugging Tips

### Frontend Issues
```bash
# Check console in browser (F12)
# Check Network tab for API calls
# Clear cache: Ctrl+Shift+R

# Or enable verbose logging in api.ts
console.log('Request:', config)
console.log('Response:', response)
```

### Backend Issues
```bash
# Check terminal output
# Add console.log in service layer
# Test endpoint with curl
curl -v http://localhost:5000/api/endpoint
```

### Port Issues
```bash
# Check what's using port 3000
lsof -i :3000        # macOS/Linux
netstat -ano | grep 3000  # Windows

# Kill process using port
kill -9 <PID>
```

## 📦 Adding Dependencies

### Frontend
```bash
cd frontend
npm install package-name
```

### Backend
```bash
cd backend
npm install package-name
```

## 🔄 Updating Dependencies

```bash
# Check outdated packages
npm outdated

# Update all packages
npm update

# Update specific package
npm install package@latest
```

## 🧪 Testing Endpoints

### Postman Import
Can create collections for:
- Patients endpoints
- Vitals endpoints
- Predictions endpoints
- Alerts endpoints

### VS Code REST Client
Create `test.http`:
```http
### Get Patients
GET http://localhost:5000/api/patients

### Get Latest Vitals
GET http://localhost:5000/api/vitals/latest

### Generate Prediction
POST http://localhost:5000/api/predictions/generate
Content-Type: application/json

{
  "heartRate": 75,
  "bloodPressure": "120/80",
  "temperature": 37.5,
  "spO2": 98
}
```

## 🔑 Key Environment Variables

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
C_PROGRAM_PATH=./src/c-modules/bin/health_analyzer.exe
```

## 📋 Code Style Checklist

- ✅ Use TypeScript for type safety
- ✅ Use `async/await` for promises
- ✅ Separate concerns (routes → controller → service → repo)
- ✅ Use camelCase for variables
- ✅ Use PascalCase for classes/components
- ✅ Add error handling
- ✅ Validate input data
- ✅ Write meaningful variable names

## 🚨 Common Errors & Fixes

| Error | Fix |
|-------|-----|
| `Cannot find module '@/...'` | Import path issue, check tsconfig paths |
| `ECONNREFUSED 127.0.0.1:5000` | Backend not running, run `npm run dev:backend` |
| `CORS error` | Backend CORS not configured, check index.ts |
| `C program not found` | Compile with `gcc -o bin/health_analyzer.exe` |
| `Port 3000 in use` | Kill process with `kill -9 <PID>` |

## 📚 Documentation Quick Links

- **README.md** - Full project documentation
- **GETTING_STARTED.md** - Detailed setup guide
- **ARCHITECTURE.md** - System design details
- **SETUP_SUMMARY.md** - Project overview

## 🎯 Development Workflow

1. **Pick a feature** from modules
2. **Create/update** component or route
3. **Test locally** with `npm run dev`
4. **Check in browser/Postman**
5. **Commit** with clear message
6. **Deploy** with `npm run build`

## 🔐 Security Reminders

- ✅ Never commit `.env` files
- ✅ Use environment variables for secrets
- ✅ Validate all user input
- ✅ Check CORS headers
- ✅ Sanitize API responses
- ✅ Use HTTPS in production

## 📱 Frontend Component Template

```typescript
'use client'

import React, { useState, useEffect } from 'react'
import { api } from '@/services/api'

export function FeatureName() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try {
      const response = await api.get('/endpoint')
      setData(response.data)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow">
      {/* Your content here */}
    </div>
  )
}
```

## 🔧 Backend Controller Template

```typescript
import { Request, Response } from 'express'
import { Service } from './service'

export class Controller {
  private service = new Service()

  async method(req: Request, res: Response) {
    try {
      const result = await this.service.method(req.body)
      res.json(result)
    } catch (error) {
      res.status(500).json({ error: 'Error message' })
    }
  }
}
```

## 🎓 Learning Paths

### For Beginners
1. Run the app
2. Look at frontend components
3. Check API endpoints with curl
4. Modify sample data
5. Add new component

### For Intermediate
1. Understand module structure
2. Add new backend module
3. Connect frontend to backend
4. Add database integration
5. Implement authentication

### For Advanced
1. Optimize C programs
2. Implement real-time updates
3. Add caching layer
4. Setup CI/CD pipeline
5. Deploy to production

---

**Last Updated**: May 12, 2026
**For Questions**: See README.md or GETTING_STARTED.md
