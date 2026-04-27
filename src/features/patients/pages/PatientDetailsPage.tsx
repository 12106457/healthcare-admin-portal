import { Link, useParams } from 'react-router-dom'
import { useAppSelector } from '../../../hooks/redux'

export const PatientDetailsPage = () => {
  const { patientId } = useParams()
  const patient = useAppSelector((state) =>
    state.patients.records.find((record) => record.id === patientId),
  )

  if (!patient) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h1 className="text-xl font-semibold text-slate-900">Patient not found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The selected patient record does not exist or has not been loaded yet.
        </p>
        <Link
          to="/patients"
          className="mt-4 inline-block text-sm font-medium text-slate-900 underline-offset-2 hover:underline"
        >
          Back to patients
        </Link>
      </section>
    )
  }

  return (
    <section className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-semibold text-slate-900">{patient.fullName}</h1>
        <p className="mt-1 text-sm text-slate-500">Patient ID: {patient.id}</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs uppercase tracking-wide text-slate-500">Demographics</p>
          <p className="mt-3 text-sm text-slate-700">Age: {patient.age}</p>
          <p className="text-sm text-slate-700">Gender: {patient.gender}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs uppercase tracking-wide text-slate-500">Clinical Snapshot</p>
          <p className="mt-3 text-sm text-slate-700">Condition: {patient.condition}</p>
          <p className="text-sm text-slate-700">Risk Level: {patient.riskLevel}</p>
          <p className="text-sm text-slate-700">Last Visit: {patient.lastVisit}</p>
        </div>
      </div>
    </section>
  )
}
