# Intelligent Health Monitoring and Prediction System

A comprehensive web application for real-time health monitoring and predictive health analysis using modern web technologies and C-based computation engine.

## 🏗️ Project Architecture

### Modular Structure

```
health-monitoring-system/
├── frontend/                 # Next.js React Web Application
│   ├── app/                 # Next.js App Router
│   ├── components/
│   │   ├── modules/         # Feature modules
│   │   │   ├── dashboard/   # Patient dashboard
│   │   │   ├── vitals/      # Vital signs tracking
│   │   │   ├── predictions/ # Health predictions
│   │   │   └── alerts/      # Alert management
│   │   └── common/          # Shared components
│   ├── hooks/               # Custom React hooks
│   ├── services/            # API services
│   └── package.json
│
├── backend/                 # Express.js API Server
│   ├── src/
│   │   ├── modules/         # Feature modules
│   │   │   ├── patients/    # Patient management
│   │   │   ├── vitals/      # Vital signs recording
│   │   │   ├── predictions/ # Health predictions
│   │   │   ├── alerts/      # Alert management
│   │   │   └── c-modules/   # C program integration
│   │   └── index.ts         # Express server
│   ├── c-modules/           # C programs
│   │   └── health_analyzer.c
│   └── package.json
│
└── package.json             # Root package.json for monorepo management
```

## 🚀 Features

### Patient Dashboard
- Overview of all monitored patients
- Real-time health status indicators
- Active alerts count
- Last update timestamp

### Vital Signs Monitoring
- Heart rate tracking
- Blood pressure monitoring
- Temperature monitoring
- SpO2 (Oxygen Saturation) tracking
- 24-hour trend visualization

### Health Predictions
- AI-powered health risk assessment
- Health score calculation
- Risk probability analysis
- Personalized recommendations

### Alert Management
- Real-time alerts
- Severity-based categorization (Critical, Warning, Info)
- Alert acknowledgment system
- Historical alert tracking

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 14 with React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Visualization**: Recharts
- **HTTP Client**: Axios
- **Date Handling**: date-fns

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **C Integration**: Child process execution
- **CORS**: Cross-origin support

### C Programs
- **Purpose**: High-performance health analysis computations
- **Functions**: Vital sign analysis, risk calculation

## 📋 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- GCC (for compiling C programs)

### Installation

1. **Install dependencies**
```bash
npm install
npm install -w frontend
npm install -w backend
```

2. **Compile C programs**
```bash
cd backend/src/c-modules
gcc -o bin/health_analyzer.exe health_analyzer.c
cd ../../..
```

3. **Setup environment variables**
```bash
# Backend
cp backend/.env.example backend/.env

# Frontend (already configured)
# frontend/.env.local is pre-configured
```

### Running Development Servers

**Option 1: Run both servers concurrently**
```bash
npm run dev
```

**Option 2: Run individually**
```bash
# Terminal 1 - Frontend (http://localhost:3000)
npm run dev:frontend

# Terminal 2 - Backend (http://localhost:5000)
npm run dev:backend
```

### Building for Production

```bash
npm run build
```

### Starting Production Server

```bash
npm start
```

## 📡 API Endpoints

### Patients Module
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create new patient
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Delete patient

### Vitals Module
- `GET /api/vitals/latest` - Get latest vital signs
- `GET /api/vitals/history` - Get vital signs history
- `POST /api/vitals/record` - Record new vital signs

### Predictions Module
- `POST /api/predictions/generate` - Generate health predictions
- `GET /api/predictions/latest` - Get latest prediction

### Alerts Module
- `GET /api/alerts` - Get all active alerts
- `POST /api/alerts` - Create new alert
- `PUT /api/alerts/:id/acknowledge` - Acknowledge alert

## 🔄 Data Flow

```
Frontend (React)
    ↓ (HTTP/REST)
Backend (Express) - Routes
    ↓ (Module Pattern)
Controllers
    ↓
Services
    ↓
Repositories
    ↓
C Programs (High-performance computation)
↓
In-Memory Storage (Development)
```

## 📦 Modular Design Benefits

- **Separation of Concerns**: Each module handles one responsibility
- **Scalability**: Easy to add new modules and features
- **Testability**: Isolated modules are easier to test
- **Maintainability**: Clear structure and organization
- **Reusability**: Shared components and utilities

## 🔐 Security Features

- CORS protection
- Error handling and logging
- Input validation in services
- API request interceptors

## 📊 Current Data

The system comes with sample data for:
- 2 Patients
- 24-hour vital signs history
- 3 Active alerts
- Health predictions

## 🔮 Future Enhancements

- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] User authentication and authorization
- [ ] Real-time updates (WebSocket)
- [ ] Advanced ML-based predictions
- [ ] Mobile app (React Native)
- [ ] Email/SMS notifications
- [ ] Data export functionality
- [ ] Advanced analytics and reporting

## 📝 License

This project is provided as-is for educational and development purposes.

## 👨‍💻 Development Guidelines

### Adding a New Feature

1. Create module folder under `backend/src/modules/` or `frontend/components/modules/`
2. Follow the structure: Routes → Controller → Service → Repository
3. Create corresponding API endpoints
4. Integrate with frontend components
5. Test end-to-end functionality

### Code Style

- Use TypeScript for type safety
- Follow camelCase for variables and functions
- Use PascalCase for classes and components
- Write meaningful variable and function names

## 🤝 Contributing

When contributing to this project:

1. Maintain the modular architecture
2. Write clear commit messages
3. Test new features thoroughly
4. Update documentation as needed
5. Follow existing code patterns

---

**Note**: This is a development version with sample data. For production use, integrate with a proper database and add authentication.
