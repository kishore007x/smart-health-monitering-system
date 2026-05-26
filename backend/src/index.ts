import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

import patientsRouter from './modules/patients/routes'
import vitalsRouter from './modules/vitals/routes'
import predictionsRouter from './modules/predictions/routes'
import alertsRouter from './modules/alerts/routes'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() })
})

// Routes
app.use('/api/patients', patientsRouter)
app.use('/api/vitals', vitalsRouter)
app.use('/api/predictions', predictionsRouter)
app.use('/api/alerts', alertsRouter)

// Error handling
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err)
  res.status(500).json({ error: 'Internal Server Error' })
})

app.listen(PORT, () => {
  console.log(`✅ Health Monitoring Backend running on port ${PORT}`)
})
