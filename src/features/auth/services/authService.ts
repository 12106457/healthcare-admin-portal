import {
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth'
import type { FirebaseError } from 'firebase/app'
import { firebaseAuth } from '../../../services/firebase/config'
import type { AuthUser, LoginFormValues } from '../types/auth.types'

const authErrorMap: Record<string, string> = {
  'auth/invalid-credential': 'Invalid email or password.',
  'auth/user-not-found': 'No account exists with this email address.',
  'auth/wrong-password': 'Invalid email or password.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/too-many-requests': 'Too many attempts. Please try again later.',
  'auth/network-request-failed':
    'Network error. Check your connection and try again.',
}

const mapFirebaseUser = (user: User): AuthUser => ({
  uid: user.uid,
  email: user.email ?? '',
  displayName: user.displayName,
})

export const mapAuthError = (error: unknown): string => {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    const firebaseError = error as FirebaseError
    return authErrorMap[firebaseError.code] ?? 'Unable to sign in right now.'
  }

  return 'An unexpected error occurred. Please try again.'
}

export const loginWithEmailPassword = async (
  credentials: LoginFormValues,
): Promise<AuthUser> => {
  const result = await signInWithEmailAndPassword(
    firebaseAuth,
    credentials.email,
    credentials.password,
  )

  return mapFirebaseUser(result.user)
}

export const logoutCurrentUser = async (): Promise<void> => {
  await signOut(firebaseAuth)
}

export const normalizeAuthUser = (user: User | null): AuthUser | null => {
  if (!user) {
    return null
  }

  return mapFirebaseUser(user)
}
