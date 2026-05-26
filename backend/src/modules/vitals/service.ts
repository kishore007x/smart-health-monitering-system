import { VitalsRepository } from './repository'

export class VitalsService {
  private repository = new VitalsRepository()

  async getLatestVitals() {
    return this.repository.getLatest()
  }

  async getVitalsHistory() {
    return this.repository.getHistory()
  }

  async recordVitals(data: any) {
    // Validate vital signs
    if (!data.heartRate || !data.bloodPressure || !data.temperature || !data.spO2) {
      throw new Error('Missing vital sign data')
    }
    return this.repository.save(data)
  }
}
