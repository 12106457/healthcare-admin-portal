export interface AuthUser {
  uid: string
  email: string
  displayName: string | null
}

export interface LoginFormValues {
  email: string
  password: string
}

export interface AuthState {
  user: AuthUser | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}
