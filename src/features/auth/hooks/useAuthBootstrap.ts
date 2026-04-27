import { useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { firebaseAuth } from '../../../services/firebase/config'
import { useAppDispatch } from '../../../hooks/redux'
import { setAuthLoading, setAuthUser } from '../../../store/slices/authSlice'
import { normalizeAuthUser } from '../services/authService'

export const useAuthBootstrap = () => {
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(setAuthLoading(true))

    const unsubscribe = onAuthStateChanged(firebaseAuth, (user) => {
      dispatch(setAuthUser(normalizeAuthUser(user)))
    })

    return unsubscribe
  }, [dispatch])
}
