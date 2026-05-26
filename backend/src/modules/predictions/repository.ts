export class PredictionsRepository {
  private predictions: any[] = []

  async save(data: any) {
    this.predictions.push(data)
    return data
  }

  async getLatest() {
    return this.predictions[this.predictions.length - 1] || null
  }

  async getAll() {
    return this.predictions
  }
}
