import type { Patient } from '../types/patient.types'

const mockPatients: Patient[] = [
  {
    id: 'P-1001',
    fullName: 'Amelia Johnson',
    age: 52,
    gender: 'Female',
    condition: 'Type 2 Diabetes',
    lastVisit: '2026-04-17',
    riskLevel: 'Medium',
  },
  {
    id: 'P-1002',
    fullName: 'Michael Clarke',
    age: 64,
    gender: 'Male',
    condition: 'Hypertension',
    lastVisit: '2026-04-24',
    riskLevel: 'High',
  },
  {
    id: 'P-1003',
    fullName: 'Sophia Patel',
    age: 39,
    gender: 'Female',
    condition: 'Asthma',
    lastVisit: '2026-04-12',
    riskLevel: 'Low',
  },
  {
    id: 'P-1004',
    fullName: 'Daniel Kim',
    age: 47,
    gender: 'Male',
    condition: 'Cardiac Arrhythmia',
    lastVisit: '2026-04-26',
    riskLevel: 'High',
  },
]

export const fetchPatients = async (): Promise<Patient[]> => {
  await new Promise((resolve) => setTimeout(resolve, 450))
  return mockPatients
}
