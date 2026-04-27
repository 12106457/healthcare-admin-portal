import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type PatientViewMode = 'grid' | 'list'

interface UiState {
  patientViewMode: PatientViewMode
}

const initialState: UiState = {
  patientViewMode: 'grid',
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setPatientViewMode(state, action: PayloadAction<PatientViewMode>) {
      state.patientViewMode = action.payload
    },
    togglePatientViewMode(state) {
      state.patientViewMode = state.patientViewMode === 'grid' ? 'list' : 'grid'
    },
  },
})

export const { setPatientViewMode, togglePatientViewMode } = uiSlice.actions
export default uiSlice.reducer
