import { Request, Response } from 'express'
import { VitalsService } from './service'

export class VitalsController {
  private service = new VitalsService()

  async getLatestVitals(req: Request, res: Response) {
    try {
      const vitals = await this.service.getLatestVitals()
      res.json(vitals)
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch vitals' })
    }
  }

  async getVitalsHistory(req: Request, res: Response) {
    try {
      const history = await this.service.getVitalsHistory()
      res.json(history)
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch vitals history' })
    }
  }

  async recordVitals(req: Request, res: Response) {
    try {
      const vitals = await this.service.recordVitals(req.body)
      res.status(201).json(vitals)
    } catch (error) {
      res.status(400).json({ error: 'Failed to record vitals' })
    }
  }
}
