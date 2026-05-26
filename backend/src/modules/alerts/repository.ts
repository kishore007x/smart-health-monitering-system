export class AlertsRepository {
  private alerts: any[] = [
    {
      id: '1',
      title: 'High Blood Pressure Detected',
      message: 'Patient John Doe has blood pressure reading of 145/95 mmHg',
      severity: 'warning',
      patientId: '1',
      acknowledged: false,
      timestamp: new Date(Date.now() - 30 * 60000),
    },
    {
      id: '2',
      title: 'Elevated Heart Rate',
      message: 'Patient Jane Smith has elevated heart rate of 105 bpm',
      severity: 'warning',
      patientId: '2',
      acknowledged: false,
      timestamp: new Date(Date.now() - 60 * 60000),
    },
    {
      id: '3',
      title: 'Temperature Alert',
      message: 'Patient John Doe has temperature of 38.5°C',
      severity: 'critical',
      patientId: '1',
      acknowledged: false,
      timestamp: new Date(Date.now() - 2 * 60 * 60000),
    },
  ]

  async findAll() {
    return this.alerts.filter(a => !a.acknowledged)
  }

  async create(data: any) {
    const alert = {
      id: String(this.alerts.length + 1),
      ...data,
      acknowledged: false,
      timestamp: new Date(),
    }
    this.alerts.push(alert)
    return alert
  }

  async acknowledge(id: string) {
    const alert = this.alerts.find(a => a.id === id)
    if (alert) {
      alert.acknowledged = true
    }
    return alert
  }
}
