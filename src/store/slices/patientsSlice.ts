import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { fetchPatients } from '../../features/patients/services/patientService'
import type {
  NewPatientInput,
  Patient,
  PatientsState,
} from '../../features/patients/types/patient.types'

const initialState: PatientsState = {
  records: [],
  isLoading: false,
  error: null,
}

export const loadPatientsThunk = createAsyncThunk(
  'patients/load',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchPatients()
    } catch {
      return rejectWithValue('Unable to load patients right now.')
    }
  },
)

const createPatientId = (): string => {
  const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `P-${Date.now().toString().slice(-6)}${randomPart}`
}

const mapNewPatientToRecord = (payload: NewPatientInput): Patient => ({
  id: createPatientId(),
  fullName: payload.fullName,
  condition: payload.condition,
  riskLevel: payload.riskLevel,
  lastVisit: payload.lastVisit,
  // Current product scope does not collect demographics during create flow.
  age: 0,
  gender: 'Other',
})

const patientsSlice = createSlice({
  name: 'patients',
  initialState,
  reducers: {
    addPatient(state, action: PayloadAction<NewPatientInput>) {
      state.records = [mapNewPatientToRecord(action.payload), ...state.records]
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadPatientsThunk.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(loadPatientsThunk.fulfilled, (state, action) => {
        state.records = action.payload
        state.isLoading = false
      })
      .addCase(loadPatientsThunk.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) ?? 'Unable to load patients right now.'
      })
  },
})

export const { addPatient } = patientsSlice.actions
export default patientsSlice.reducer
