export class VitalsRepository {
  private vitalsHistory: any[] = [
    {
      time: '00:00',
      heartRate: 70,
      temperature: 37.2,
      bloodPressure: '120/80',
      spO2: 98,
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    },
    {
      time: '04:00',
      heartRate: 68,
      temperature: 37.1,
      bloodPressure: '118/78',
      spO2: 97,
      timestamp: new Date(Date.now() - 20 * 60 * 60 * 1000),
    },
    {
      time: '08:00',
      heartRate: 75,
      temperature: 37.3,
      bloodPressure: '122/82',
      spO2: 98,
      timestamp: new Date(Date.now() - 16 * 60 * 60 * 1000),
    },
    {
      time: '12:00',
      heartRate: 72,
      temperature: 37.5,
      bloodPressure: '121/81',
      spO2: 98,
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
    },
    {
      time: '16:00',
      heartRate: 74,
      temperature: 37.4,
      bloodPressure: '120/79',
      spO2: 99,
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    },
    {
      time: '20:00',
      heartRate: 71,
      temperature: 37.2,
      bloodPressure: '119/78',
      spO2: 97,
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    },
    {
      time: 'Now',
      heartRate: 72,
      temperature: 37.5,
      bloodPressure: '120/80',
      spO2: 98,
      timestamp: new Date(),
    },
  ]

  async getLatest() {
    return this.vitalsHistory[this.vitalsHistory.length - 1]
  }

  async getHistory() {
    return this.vitalsHistory
  }

  async save(data: any) {
    const vital = {
      ...data,
      timestamp: new Date(),
    }
    this.vitalsHistory.push(vital)
    return vital
  }
}
