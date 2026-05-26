import express from 'express'
import { PatientController } from './controller'

const router = express.Router()
const controller = new PatientController()

router.get('/', (req, res) => controller.getAllPatients(req, res))
router.get('/:id', (req, res) => controller.getPatientById(req, res))
router.post('/', (req, res) => controller.createPatient(req, res))
router.put('/:id', (req, res) => controller.updatePatient(req, res))
router.delete('/:id', (req, res) => controller.deletePatient(req, res))

export default router
