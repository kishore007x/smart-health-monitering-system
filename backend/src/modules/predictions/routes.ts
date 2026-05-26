import express from 'express'
import { PredictionsController } from './controller'

const router = express.Router()
const controller = new PredictionsController()

router.post('/generate', (req, res) => controller.generatePredictions(req, res))
router.get('/latest', (req, res) => controller.getLatestPrediction(req, res))

export default router
