# Project Structure Overview

## Directory Tree

```
c:\Kishore Projects\Pooja Capstone/
│
├── frontend/                           # Next.js React Web Application
│   ├── app/                           # Next.js App Router
│   │   ├── page.tsx                   # Home page
│   │   ├── layout.tsx                 # Root layout wrapper
│   │   └── globals.css                # Global styles & Tailwind imports
│   │
│   ├── components/                    # React Components (modular)
│   │   ├── modules/                   # Feature-specific modules
│   │   │   ├── dashboard/
│   │   │   │   └── index.tsx         # Main dashboard component
│   │   │   ├── vitals/
│   │   │   │   └── index.tsx         # Vital signs tracking
│   │   │   ├── predictions/
│   │   │   │   └── index.tsx         # Health predictions display
│   │   │   └── alerts/
│   │   │       └── index.tsx         # Alert management
│   │   └── common/                    # Shared components
│   │       └── Header.tsx             # App header component
│   │
│   ├── hooks/                         # Custom React Hooks
│   │   └── usePatientData.ts         # Patient data fetching hook
│   │
│   ├── services/                      # API & External Services
│   │   └── api.ts                     # Axios API client with interceptors
│   │
│   ├── package.json                   # Frontend dependencies
│   ├── tsconfig.json                  # TypeScript configuration
│   ├── next.config.js                 # Next.js configuration
│   ├── .env.local                     # Frontend environment variables
│   └── .gitignore                     # Git ignore rules
│
├── backend/                           # Express.js REST API Server
│   ├── src/                           # Source code
│   │   ├── modules/                   # Feature modules (modular architecture)
│   │   │   ├── patients/              # Patient Management Module
│   │   │   │   ├── routes.ts         # Route definitions
│   │   │   │   ├── controller.ts     # Request handlers
│   │   │   │   ├── service.ts        # Business logic
│   │   │   │   └── repository.ts     # Data access layer
│   │   │   │
│   │   │   ├── vitals/                # Vital Signs Module
│   │   │   │   ├── routes.ts
│   │   │   │   ├── controller.ts
│   │   │   │   ├── service.ts
│   │   │   │   └── repository.ts
│   │   │   │
│   │   │   ├── predictions/           # Health Predictions Module
│   │   │   │   ├── routes.ts
│   │   │   │   ├── controller.ts
│   │   │   │   ├── service.ts
│   │   │   │   └── repository.ts
│   │   │   │
│   │   │   ├── alerts/                # Alert Management Module
│   │   │   │   ├── routes.ts
│   │   │   │   ├── controller.ts
│   │   │   │   ├── service.ts
│   │   │   │   └── repository.ts
│   │   │   │
│   │   │   └── c-modules/             # C Program Integration
│   │   │       └── health-analyzer.ts # C wrapper/interface
│   │   │
│   │   └── index.ts                   # Express server entry point
│   │
│   ├── c-modules/                     # C Programs & Compiled Binaries
│   │   ├── health_analyzer.c         # C health analysis program
│   │   └── bin/                       # Compiled executables
│   │       └── health_analyzer.exe   # Compiled C program
│   │
│   ├── dist/                          # Compiled JavaScript output
│   │
│   ├── package.json                   # Backend dependencies
│   ├── tsconfig.json                  # TypeScript configuration
│   ├── .env.example                   # Example environment variables
│   └── .env                           # Actual environment variables (git ignored)
│
├── package.json                       # Root workspace package.json
├── README.md                          # Project documentation
├── GETTING_STARTED.md                 # Quick start guide
├── ARCHITECTURE.md                    # This file - Architecture overview
└── .gitignore                         # Global git ignore rules
```

## Module Pattern Architecture

Each module follows this pattern:

```
module/
├── routes.ts       # Express router & endpoint definitions
├── controller.ts   # HTTP request handlers
├── service.ts      # Business logic & validation
└── repository.ts   # Data persistence layer
```

### Data Flow for each Module

```
HTTP Request
    ↓
routes.ts (Express Router)
    ↓
controller.ts (Request Handler)
    ↓
service.ts (Business Logic)
    ↓
repository.ts (Data Access)
    ↓
Data (In-memory or C program)
    ↓
Response → HTTP Response
```

## Key Components

### Frontend Modules

#### Dashboard Module
- **Purpose**: Main overview of system status
- **Components**: PatientDashboard
- **Data**: Aggregates data from vitals, predictions, alerts
- **File**: `frontend/components/modules/dashboard/index.tsx`

#### Vitals Module
- **Purpose**: Real-time vital signs monitoring
- **Components**: VitalsModule
- **Data**: Heart rate, blood pressure, temperature, SpO2
- **Visualization**: Line charts for trends
- **File**: `frontend/components/modules/vitals/index.tsx`

#### Predictions Module
- **Purpose**: Health risk assessment and predictions
- **Components**: PredictionModule
- **Data**: Health score, risk analysis, recommendations
- **Integration**: Calls backend C program
- **File**: `frontend/components/modules/predictions/index.tsx`

#### Alerts Module
- **Purpose**: Alert management and display
- **Components**: AlertsModule
- **Data**: Alert list with severity levels
- **File**: `frontend/components/modules/alerts/index.tsx`

### Backend Modules

#### Patients Module
- **Endpoints**:
  - `GET /api/patients` - List all patients
  - `GET /api/patients/:id` - Get patient details
  - `POST /api/patients` - Create patient
  - `PUT /api/patients/:id` - Update patient
  - `DELETE /api/patients/:id` - Delete patient
- **Data**: Patient info, medical history

#### Vitals Module
- **Endpoints**:
  - `GET /api/vitals/latest` - Current vital signs
  - `GET /api/vitals/history` - Historical vital signs
  - `POST /api/vitals/record` - Record new vitals
- **Data**: Heart rate, BP, temperature, SpO2

#### Predictions Module
- **Endpoints**:
  - `POST /api/predictions/generate` - Analyze vitals
  - `GET /api/predictions/latest` - Get latest analysis
- **Data**: Health score, risks, recommendations
- **C Integration**: Calls health_analyzer.exe

#### Alerts Module
- **Endpoints**:
  - `GET /api/alerts` - Get active alerts
  - `POST /api/alerts` - Create alert
  - `PUT /api/alerts/:id/acknowledge` - Acknowledge alert
- **Data**: Alert info, severity, timestamp

### C Programs

#### health_analyzer.c
- **Purpose**: High-performance health data analysis
- **Input**: Heart rate, BP, temperature, SpO2
- **Output**: Health score, status, risk assessment
- **Compilation**: `gcc -o bin/health_analyzer.exe health_analyzer.c`
- **Integration**: Called from predictions service

## Technology Decisions

### Why Modular Architecture?

1. **Scalability**: Easy to add new modules
2. **Maintainability**: Clear separation of concerns
3. **Testability**: Each module can be tested independently
4. **Reusability**: Modules can be reused across features
5. **Team Development**: Different teams can work on different modules

### Why C for Analysis?

1. **Performance**: C is faster than JavaScript for computation
2. **Legacy Code**: Existing health algorithms might be in C
3. **Specialization**: Health analysis requires precise calculations
4. **Efficiency**: Low-level memory management for large datasets

### Why Next.js?

1. **Full-stack**: Can use API routes if needed
2. **Performance**: Optimized rendering and bundle splitting
3. **SEO**: Server-side rendering capabilities
4. **Developer Experience**: Hot module reloading
5. **Deployment**: Easy deployment to Vercel

### Why Express for Backend?

1. **Simplicity**: Minimal setup and learning curve
2. **Flexibility**: Easy to integrate various services
3. **Middleware**: Rich ecosystem of middleware
4. **Node.js**: Same language as frontend (JavaScript/TypeScript)

## Data Storage

### Current Implementation
- **In-Memory Storage**: Data stored in JavaScript arrays
- **Benefits**: Development speed, no database setup
- **Limitations**: Data lost on restart, not scalable

### Future Implementation
- **PostgreSQL** via Supabase: Relational data
- **MongoDB**: Flexible schema for diverse health records
- **TimeSeries DB**: Optimized for vital signs tracking

## API Communication

### Frontend to Backend Flow

```typescript
// Frontend (React)
const { data } = await api.post('/predictions/generate', vitalsData)

// Interceptor adds auth headers
// API_BASE_URL = http://localhost:5000/api

// Backend (Express)
app.post('/api/predictions/generate', (req, res) => {
  // Route → Controller → Service → Repository
  const prediction = service.analyzVitals(req.body)
  res.json(prediction)
})
```

## Environment Configuration

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Backend (.env)
```
PORT=5000
NODE_ENV=development
C_PROGRAM_PATH=./src/c-modules/bin/health_analyzer.exe
```

## Deployment Architecture

### Development
```
Frontend: http://localhost:3000
Backend: http://localhost:5000
C Program: ./bin/health_analyzer.exe
```

### Production
```
Frontend: Vercel / Netlify
Backend: Heroku / Railway / AWS
C Program: Precompiled for production OS
```

## Testing Strategy

### Frontend Testing
- Component testing with Jest/React Testing Library
- E2E testing with Playwright

### Backend Testing
- Unit tests for services
- Integration tests for API endpoints
- C program testing with sample inputs

## Security Considerations

1. **CORS**: Configured in Express
2. **Input Validation**: In service layer
3. **Error Handling**: Centralized error middleware
4. **Environment Variables**: Secrets in .env files
5. **Rate Limiting**: Can be added to Express

## Performance Optimization

### Frontend
- Code splitting via Next.js
- Image optimization
- CSS minification (Tailwind)
- Component lazy loading

### Backend
- Request validation before processing
- Caching of frequently accessed data
- C program for computation-heavy tasks
- Connection pooling for future database

## Monitoring & Logging

### Current Implementation
- Console logs in development
- Error logging in backend

### Future Implementation
- Structured logging (Winston/Bunyan)
- Error tracking (Sentry)
- Performance monitoring (New Relic)
- Health check endpoints

---

## Adding a New Module

### Steps to Add "Medications" Module

1. **Backend Structure**:
   ```bash
   mkdir backend/src/modules/medications
   # Create: routes.ts, controller.ts, service.ts, repository.ts
   ```

2. **Register in Express** (backend/src/index.ts):
   ```typescript
   import medicationsRouter from './modules/medications/routes'
   app.use('/api/medications', medicationsRouter)
   ```

3. **Frontend Structure**:
   ```bash
   mkdir frontend/components/modules/medications
   # Create: index.tsx
   ```

4. **Create API Service** (frontend/services/):
   ```typescript
   export const fetchMedications = () => api.get('/medications')
   ```

5. **Integrate in Dashboard**:
   ```typescript
   import { MedicationsModule } from '@/components/modules/medications'
   ```

This modular approach ensures consistency and maintainability across the entire project.
