import { Request, Response } from 'express'
import { AlertsService } from './service'

export class AlertsController {
  private service = new AlertsService()

  async getAlerts(req: Request, res: Response) {
    try {
      const alerts = await this.service.getAllAlerts()
      res.json(alerts)
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch alerts' })
    }
  }

  async createAlert(req: Request, res: Response) {
    try {
      const alert = await this.service.createAlert(req.body)
      res.status(201).json(alert)
    } catch (error) {
      res.status(400).json({ error: 'Failed to create alert' })
    }
  }

  async acknowledgeAlert(req: Request, res: Response) {
    try {
      const alert = await this.service.acknowledgeAlert(req.params.id)
      res.json(alert)
    } catch (error) {
      res.status(400).json({ error: 'Failed to acknowledge alert' })
    }
  }
}
