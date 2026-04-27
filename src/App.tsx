import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuthBootstrap } from './features/auth/hooks/useAuthBootstrap'
import { LoginPage } from './features/auth/pages/LoginPage'
import { ProtectedRoute } from './routes/ProtectedRoute'
import { AppShell } from './components/layout/AppShell'
import { Card } from './components/ui/Card'

const DashboardPage = lazy(() =>
  import('./app/pages/DashboardPage').then((module) => ({
    default: module.DashboardPage,
  })),
)
const PatientsPage = lazy(() =>
  import('./features/patients/pages/PatientsPage').then((module) => ({
    default: module.PatientsPage,
  })),
)
const PatientDetailsPage = lazy(() =>
  import('./features/patients/pages/PatientDetailsPage').then((module) => ({
    default: module.PatientDetailsPage,
  })),
)
const AnalyticsPage = lazy(() =>
  import('./features/analytics/pages/AnalyticsPage').then((module) => ({
    default: module.AnalyticsPage,
  })),
)

function App() {
  useAuthBootstrap()

  const routeFallback = (
    <div
      className="flex min-h-screen items-center justify-center text-sm text-slate-600"
      role="status"
      aria-live="polite"
    >
      Loading workspace...
    </div>
  )

  const notFoundPage = (
    <main className="flex min-h-screen items-center justify-center p-6">
      <Card className="w-full max-w-md text-center">
        <h1 className="text-xl font-semibold text-slate-900">Page not found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The requested route does not exist. Use navigation to continue.
        </p>
      </Card>
    </main>
  )

  return (
    <Suspense fallback={routeFallback}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AppShell />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/patients" element={<PatientsPage />} />
            <Route path="/patients/:patientId" element={<PatientDetailsPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
          </Route>
        </Route>
        <Route path="/" element={<Navigate replace to="/dashboard" />} />
        <Route path="*" element={notFoundPage} />
      </Routes>
    </Suspense>
  )
}

export default App
