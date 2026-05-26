import express from 'express'
import { VitalsController } from './controller'

const router = express.Router()
const controller = new VitalsController()

router.get('/latest', (req, res) => controller.getLatestVitals(req, res))
router.get('/history', (req, res) => controller.getVitalsHistory(req, res))
router.post('/record', (req, res) => controller.recordVitals(req, res))

export default router
