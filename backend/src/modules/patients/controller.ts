import { Request, Response } from 'express'
import { PatientService } from './service'

export class PatientController {
  private service = new PatientService()

  async getAllPatients(req: Request, res: Response) {
    try {
      const patients = await this.service.getAllPatients()
      res.json(patients)
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch patients' })
    }
  }

  async getPatientById(req: Request, res: Response) {
    try {
      const patient = await this.service.getPatientById(req.params.id)
      if (!patient) {
        return res.status(404).json({ error: 'Patient not found' })
      }
      res.json(patient)
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch patient' })
    }
  }

  async createPatient(req: Request, res: Response) {
    try {
      const patient = await this.service.createPatient(req.body)
      res.status(201).json(patient)
    } catch (error) {
      res.status(400).json({ error: 'Failed to create patient' })
    }
  }

  async updatePatient(req: Request, res: Response) {
    try {
      const patient = await this.service.updatePatient(req.params.id, req.body)
      res.json(patient)
    } catch (error) {
      res.status(400).json({ error: 'Failed to update patient' })
    }
  }

  async deletePatient(req: Request, res: Response) {
    try {
      await this.service.deletePatient(req.params.id)
      res.json({ message: 'Patient deleted' })
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete patient' })
    }
  }
}
