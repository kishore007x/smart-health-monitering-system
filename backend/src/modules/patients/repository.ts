export class PatientRepository {
  private patients: any[] = [
    {
      id: '1',
      name: 'John Doe',
      age: 45,
      email: 'john@example.com',
      phone: '555-0100',
      medicalHistory: ['Hypertension', 'Diabetes'],
      createdAt: new Date(),
    },
    {
      id: '2',
      name: 'Jane Smith',
      age: 38,
      email: 'jane@example.com',
      phone: '555-0101',
      medicalHistory: ['Asthma'],
      createdAt: new Date(),
    },
  ]

  async findAll() {
    return this.patients
  }

  async findById(id: string) {
    return this.patients.find(p => p.id === id)
  }

  async create(data: any) {
    const patient = {
      id: String(this.patients.length + 1),
      ...data,
      createdAt: new Date(),
    }
    this.patients.push(patient)
    return patient
  }

  async update(id: string, data: any) {
    const index = this.patients.findIndex(p => p.id === id)
    if (index === -1) return null
    this.patients[index] = { ...this.patients[index], ...data }
    return this.patients[index]
  }

  async delete(id: string) {
    const index = this.patients.findIndex(p => p.id === id)
    if (index === -1) return false
    this.patients.splice(index, 1)
    return true
  }
}
