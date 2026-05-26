import { Request, Response } from 'express'
import { PredictionsService } from './service'

export class PredictionsController {
  private service = new PredictionsService()

  async generatePredictions(req: Request, res: Response) {
    try {
      const predictions = await this.service.analyzVitals(req.body)
      res.json(predictions)
    } catch (error) {
      console.error('Prediction error:', error)
      res.status(500).json({ error: 'Failed to generate predictions' })
    }
  }

  async getLatestPrediction(req: Request, res: Response) {
    try {
      const prediction = await this.service.getLatestPrediction()
      res.json(prediction)
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch prediction' })
    }
  }
}
