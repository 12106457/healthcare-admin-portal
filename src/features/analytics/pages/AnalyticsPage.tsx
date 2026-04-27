import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Card } from '../../../components/ui/Card'

const analyticsData = [
  { name: 'Mon', admissions: 24, dischargeRate: 76 },
  { name: 'Tue', admissions: 31, dischargeRate: 71 },
  { name: 'Wed', admissions: 28, dischargeRate: 74 },
  { name: 'Thu', admissions: 35, dischargeRate: 69 },
  { name: 'Fri', admissions: 30, dischargeRate: 73 },
  { name: 'Sat', admissions: 19, dischargeRate: 81 },
  { name: 'Sun', admissions: 22, dischargeRate: 78 },
]

const summaryCards = [
  { title: 'Avg. Admissions', value: '27/day', tone: 'text-slate-900' },
  { title: 'Discharge Rate', value: '74%', tone: 'text-emerald-600' },
  { title: 'Readmission Risk', value: '11%', tone: 'text-amber-600' },
] as const

export const AnalyticsPage = () => {
  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-slate-900">Analytics</h1>
        <p className="mt-1 text-sm text-slate-600">
          Weekly admissions trend for operational planning.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {summaryCards.map((card) => (
          <Card key={card.title}>
            <p className="text-sm text-slate-500">{card.title}</p>
            <p className={`mt-1 text-2xl font-semibold ${card.tone}`}>{card.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card className="h-80 p-4">
          <p className="mb-3 text-sm font-medium text-slate-700">Admissions Trend</p>
          <ResponsiveContainer width="100%" height="90%">
            <LineChart data={analyticsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="admissions"
                stroke="#0f172a"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="h-80 p-4">
          <p className="mb-3 text-sm font-medium text-slate-700">Discharge Efficiency</p>
          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={analyticsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Bar dataKey="dischargeRate" fill="#334155" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card className="p-4">
        <p className="text-sm text-slate-600">
          Data refresh cadence: every 15 minutes. Last synced 2 minutes ago.
        </p>
      </Card>
    </section>
  )
}
