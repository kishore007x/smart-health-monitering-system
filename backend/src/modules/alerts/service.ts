import { AlertsRepository } from './repository'

export class AlertsService {
  private repository = new AlertsRepository()

  async getAllAlerts() {
    return this.repository.findAll()
  }

  async createAlert(data: any) {
    return this.repository.create(data)
  }

  async acknowledgeAlert(id: string) {
    return this.repository.acknowledge(id)
  }
}
