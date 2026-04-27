export interface Patient {
  id: string
  fullName: string
  age: number
  gender: 'Male' | 'Female' | 'Other'
  condition: string
  lastVisit: string
  riskLevel: 'Low' | 'Medium' | 'High'
}

export interface PatientsState {
  records: Patient[]
  isLoading: boolean
  error: string | null
}

export interface NewPatientInput {
  fullName: string
  condition: string
  riskLevel: Patient['riskLevel']
  lastVisit: string
}
