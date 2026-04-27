import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../hooks/redux'
import { clearAuthError, loginThunk } from '../../../store/slices/authSlice'
import type { LoginFormValues } from '../types/auth.types'
import { Input } from '../../../components/ui/Input'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
})

export const LoginPage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated, isLoading, error } = useAppSelector((state) => state.auth)

  // 🔥 NEW STATE
  const [showTestCredentials, setShowTestCredentials] = useState(false)

  const {
    register,
    handleSubmit,
    setValue, // 👈 needed for autofill
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
  })

  useEffect(() => {
    return () => {
      dispatch(clearAuthError())
    }
  }, [dispatch])

  if (isAuthenticated) {
    return <Navigate replace to="/dashboard" />
  }

  const onSubmit = async (values: LoginFormValues) => {
    const resultAction = await dispatch(loginThunk(values))

    if (loginThunk.fulfilled.match(resultAction)) {
      const redirectTo = (location.state as { from?: string } | null)?.from ?? '/dashboard'
      navigate(redirectTo, { replace: true })
    }
  }

  // 🔥 Autofill logic
  const handleAutofill = () => {
    setValue('email', 'test@gmail.com')
    setValue('password', 'Test@123')
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <Card className="w-full max-w-md p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Welcome back</h1>
        <p className="mt-1 text-sm text-slate-600">
          Sign in to access your healthcare operations workspace.
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="email">
              Email
            </label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              {...register('email')}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="password">
              Password
            </label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              {...register('password')}
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
            )}
          </div>

          {error && (
            <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}

          <Button type="submit" disabled={isLoading} fullWidth>
            {isLoading ? 'Signing in...' : 'Sign in'}
          </Button>
        </form>

        {/* 🔥 TEST CREDENTIALS SECTION */}
        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => setShowTestCredentials((prev) => !prev)}
            className="text-xs text-slate-500 hover:text-slate-700 underline"
          >
            Use test credentials
          </button>
        </div>

        {showTestCredentials && (
          <div className="mt-3 rounded-md border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
            <p><strong>Email:</strong> test@gmail.com</p>
            <p><strong>Password:</strong> Test@123</p>

            <Button
              type="button"
              variant="secondary"
              className="mt-3 w-full"
              onClick={handleAutofill}
            >
              Fill Credentials
            </Button>

            {/* 👇 This is intentional for reviewers */}
            <p className="mt-2 text-[10px] text-slate-400">
              Demo credentials for testing purposes only.
            </p>
          </div>
        )}
      </Card>
    </main>
  )
}