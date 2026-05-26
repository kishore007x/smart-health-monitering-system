import express from 'express'
import { AlertsController } from './controller'

const router = express.Router()
const controller = new AlertsController()

router.get('/', (req, res) => controller.getAlerts(req, res))
router.post('/', (req, res) => controller.createAlert(req, res))
router.put('/:id/acknowledge', (req, res) => controller.acknowledgeAlert(req, res))

export default router
