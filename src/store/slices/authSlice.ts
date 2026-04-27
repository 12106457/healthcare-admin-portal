import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import {
  loginWithEmailPassword,
  mapAuthError,
} from '../../features/auth/services/authService'
import type {
  AuthState,
  AuthUser,
  LoginFormValues,
} from '../../features/auth/types/auth.types'

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
}

export const loginThunk = createAsyncThunk<
  AuthUser,
  LoginFormValues,
  { rejectValue: string }
>('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    return await loginWithEmailPassword(credentials)
  } catch (error) {
    return rejectWithValue(mapAuthError(error))
  }
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthUser(state, action: PayloadAction<AuthUser | null>) {
      state.user = action.payload
      state.isAuthenticated = Boolean(action.payload)
      state.error = null
      state.isLoading = false
    },
    clearAuthError(state) {
      state.error = null
    },
    setAuthLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.user = action.payload
        state.isAuthenticated = true
        state.isLoading = false
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload ?? 'Unable to sign in right now.'
      })
  },
})

export const { setAuthUser, clearAuthError, setAuthLoading } = authSlice.actions
export default authSlice.reducer
