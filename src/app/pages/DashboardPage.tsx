import { memo } from 'react'
import { Card } from '../../components/ui/Card'

const metrics = [
  { label: 'Active Patients', value: '1,248', tone: 'text-slate-900' },
  { label: 'High Risk Cases', value: '92', tone: 'text-rose-600' },
  { label: 'Appointments Today', value: '176', tone: 'text-slate-900' },
  { label: 'Bed Utilization', value: '81%', tone: 'text-emerald-600' },
] as const

export const DashboardPage = () => {
  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-600">
          Operational overview for care coordinators and clinical teams.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <DashboardMetricCard key={metric.label} {...metric} />
        ))}
      </div>
    </section>
  )
}

const DashboardMetricCard = memo(
  ({
    label,
    value,
    tone,
  }: {
    label: string
    value: string
    tone: string
  }) => (
    <Card>
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`mt-1 text-2xl font-semibold ${tone}`}>{value}</p>
    </Card>
  ),
)

DashboardMetricCard.displayName = 'DashboardMetricCard'
