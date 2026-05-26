import { PredictionsRepository } from './repository'
import { CHealthAnalyzer } from '../c-modules/health-analyzer'

export class PredictionsService {
  private repository = new PredictionsRepository()
  private healthAnalyzer = new CHealthAnalyzer()

  async analyzVitals(vitals: any) {
    try {
      // Call C module for health analysis
      const analysis = await this.healthAnalyzer.analyze({
        heartRate: vitals.heartRate,
        bloodPressure: vitals.bloodPressure,
        temperature: vitals.temperature,
        spO2: vitals.spO2,
      })

      const prediction = {
        timestamp: new Date(),
        healthScore: analysis.healthScore,
        status: analysis.status,
        risks: analysis.risks,
        recommendations: analysis.recommendations,
      }

      this.repository.save(prediction)
      return prediction
    } catch (error) {
      console.error('Error analyzing vitals:', error)
      throw error
    }
  }

  async getLatestPrediction() {
    return this.repository.getLatest()
  }
}
