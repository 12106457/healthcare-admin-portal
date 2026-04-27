import { memo, useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../hooks/redux'
import { addPatient, loadPatientsThunk } from '../../../store/slices/patientsSlice'
import { togglePatientViewMode } from '../../../store/slices/uiSlice'
import { Card } from '../../../components/ui/Card'
import { Button } from '../../../components/ui/Button'
import { Table } from '../../../components/ui/Table'
import type { NewPatientInput, Patient } from '../types/patient.types'
import {
  pushNewPatientNotification,
  requestNotificationPermission,
} from '../../../services/notifications/notificationService'
import { AddPatientForm } from '../components/AddPatientForm'
import { Modal } from '../../../components/ui/Modal'

export const PatientsPage = () => {
  const dispatch = useAppDispatch()
  const { records, isLoading, error } = useAppSelector((state) => state.patients)
  const patientViewMode = useAppSelector((state) => state.ui.patientViewMode)
  const [createSuccess, setCreateSuccess] = useState<string | null>(null)
  const [createError, setCreateError] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!records.length) {
      void dispatch(loadPatientsThunk())
    }
  }, [dispatch, records.length])

  const handleAddPatient = useCallback(
    async (values: NewPatientInput) => {
      setCreateSuccess(null)
      setCreateError(null)
      setIsSubmitting(true)

      try {
        dispatch(addPatient(values))
        setCreateSuccess(`Patient "${values.fullName}" added successfully.`)
        setIsModalOpen(false)

        void (async () => {
          const permission = await requestNotificationPermission()
          if (permission === 'granted') {
            await pushNewPatientNotification(values.fullName)
          }
        })()

        return true
      } catch {
        setCreateError('Unable to add patient right now. Please try again.')
        return false
      } finally {
        setIsSubmitting(false)
      }
    },
    [dispatch],
  )

  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Patients</h1>
          <p className="mt-1 text-sm text-slate-600">
            Unified patient records across departments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" onClick={() => dispatch(togglePatientViewMode())}>
            Switch to {patientViewMode === 'grid' ? 'List' : 'Grid'} view
          </Button>
          <Button onClick={() => setIsModalOpen(true)}>Add Patient</Button>
        </div>
      </header>

      {isLoading && (
        <p className="text-sm text-slate-600" role="status" aria-live="polite">
          Loading patients...
        </p>
      )}
      {error && (
        <p className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      )}
      {createSuccess && (
        <p className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          {createSuccess}
        </p>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Patient">
        <AddPatientForm
          onSubmitPatient={handleAddPatient}
          onCancel={() => setIsModalOpen(false)}
          isSubmitting={isSubmitting}
          submitError={createError}
        />
      </Modal>

      {!isLoading && !error && records.length === 0 && (
        <Card>
          <p className="text-sm text-slate-600">
            No patients found. Data source returned an empty result.
          </p>
        </Card>
      )}

      {!isLoading && !error && patientViewMode === 'grid' && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {records.map((patient) => (
            <PatientGridCard key={patient.id} patient={patient} />
          ))}
        </div>
      )}

      {!isLoading && !error && patientViewMode === 'list' && (
        <Table className="divide-y divide-slate-200">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Patient</th>
              <th className="px-4 py-3">Condition</th>
              <th className="px-4 py-3">Risk</th>
              <th className="px-4 py-3">Last Visit</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {records.map((patient) => (
              <PatientTableRow key={patient.id} patient={patient} />
            ))}
          </tbody>
        </Table>
      )}
    </section>
  )
}

const PatientGridCard = memo(({ patient }: { patient: Patient }) => (
  <Card className="p-4">
    <div className="flex items-start justify-between gap-3">
      <div>
        <h2 className="text-base font-semibold text-slate-900">{patient.fullName}</h2>
        <p className="text-xs text-slate-500">{patient.id}</p>
      </div>
      <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700">
        {patient.riskLevel}
      </span>
    </div>
    <p className="mt-3 text-sm text-slate-600">Condition: {patient.condition}</p>
    <p className="text-sm text-slate-600">Last Visit: {patient.lastVisit}</p>
    <Link
      to={`/patients/${patient.id}`}
      className="mt-4 inline-block text-sm font-medium text-slate-900 underline-offset-2 hover:underline"
    >
      View details
    </Link>
  </Card>
))

PatientGridCard.displayName = 'PatientGridCard'

const PatientTableRow = memo(({ patient }: { patient: Patient }) => (
  <tr>
    <td className="px-4 py-3">
      <p className="font-medium text-slate-900">{patient.fullName}</p>
      <p className="text-xs text-slate-500">{patient.id}</p>
    </td>
    <td className="px-4 py-3 text-slate-700">{patient.condition}</td>
    <td className="px-4 py-3 text-slate-700">{patient.riskLevel}</td>
    <td className="px-4 py-3 text-slate-700">{patient.lastVisit}</td>
    <td className="px-4 py-3">
      <Link
        to={`/patients/${patient.id}`}
        className="font-medium text-slate-900 underline-offset-2 hover:underline"
      >
        Open
      </Link>
    </td>
  </tr>
))

PatientTableRow.displayName = 'PatientTableRow'
