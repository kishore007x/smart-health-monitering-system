import { PatientRepository } from './repository'

export class PatientService {
  private repository = new PatientRepository()

  async getAllPatients() {
    return this.repository.findAll()
  }

  async getPatientById(id: string) {
    return this.repository.findById(id)
  }

  async createPatient(data: any) {
    return this.repository.create(data)
  }

  async updatePatient(id: string, data: any) {
    return this.repository.update(id, data)
  }

  async deletePatient(id: string) {
    return this.repository.delete(id)
  }
}
