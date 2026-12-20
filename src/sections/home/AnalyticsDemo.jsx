import { useState } from 'react'
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, BarChart, Bar,
} from 'recharts'
import { ChartColumn, Database, Lightbulb, TrendingUp, Trophy } from 'lucide-react'
import GlassCard from '../../components/ui/GlassCard'
import { datasets } from '../../data/datasets'
import { slate, light, accent, accentText, muted, slateLight } from '../../data/palette'

const COLORS = [accent, light, slateLight, '#8F96A6']

const tooltipStyle = {
  contentStyle: {
    background: slate,
    border: `1px solid ${slateLight}`,
    borderRadius: 12,
    color: light,
  },
  itemStyle: { color: light },
  labelStyle: { color: accentText },
}

function ChartBox({ title, children }) {
  return (
    <div className="rounded-2xl border border-midnight bg-navy/50 p-4">
      <h3 className="mb-2 text-sm text-soft/70">{title}</h3>
      <div className="h-48">{children}</div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-midnight bg-navy/50 p-4">
      <Icon className="shrink-0 text-soft/80" />
      <div>
        <p className="text-xs text-soft/70">{label}</p>
        <p className="font-heading text-2xl">{value}</p>
      </div>
    </div>
  )
}

export default function AnalyticsDemo() {
  const [selectedId, setSelectedId] = useState(datasets[0].id)
  const data = datasets.find((d) => d.id === selectedId)

  const values = data.trend.map((p) => p.value)
  const average = Math.round(values.reduce((a, b) => a + b, 0) / values.length)
  const highest = data.trend.reduce((a, b) => (b.value > a.value ? b : a))
  const growth = Math.round(((values.at(-1) - values[0]) / values[0]) * 100)
  const topShare = data.share[0]

  return (
    <GlassCard>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 font-heading text-lg">
            <ChartColumn size={18} className="text-soft/80" /> Interactive Dashboard
            <span className="rounded-full bg-midnight px-2 py-0.5 font-sans text-xs">
              Sample Data
            </span>
          </p>
          <p className="mt-1 text-sm text-soft/70">
            Sample data only, not real results. Pick a dataset to see the charts update.
          </p>
        </div>

        <label className="text-sm">
          <span className="sr-only">Select dataset</span>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="rounded-full bg-midnight px-4 py-2"
          >
            {datasets.map((d) => (
              <option key={d.id} value={d.id} className="bg-navy">
                {d.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div key={selectedId} className="mt-6 grid gap-4 lg:grid-cols-3">
        <ChartBox title={`Trend: ${data.trendName}`}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.trend}>
              <CartesianGrid stroke={light} strokeOpacity={0.12} vertical={false} />
              <XAxis dataKey="month" stroke={muted} tick={{ fill: muted }} fontSize={12} />
              <YAxis stroke={muted} tick={{ fill: muted }} fontSize={12} width={32} />
              <Tooltip {...tooltipStyle} />
              <Line
                type="monotone"
                dataKey="value"
                name={data.trendName}
                stroke={accent}
                strokeWidth={3}
                dot={{ fill: light, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartBox>

        <ChartBox title="Share">
          <div className="relative h-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.share}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="62%"
                  outerRadius="90%"
                  stroke="none"
                >
                  {data.share.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip {...tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
              <p className="font-heading text-2xl">{topShare.value}%</p>
              <p className="text-xs text-soft/70">{topShare.name}</p>
            </div>
          </div>
        </ChartBox>

        <ChartBox title="By category">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.categories}>
              <CartesianGrid stroke={light} strokeOpacity={0.12} vertical={false} />
              <XAxis dataKey="name" stroke={muted} tick={{ fill: muted }} fontSize={11} />
              <YAxis stroke={muted} tick={{ fill: muted }} fontSize={12} width={32} />
              <Tooltip {...tooltipStyle} cursor={{ fill: '#F6F1F51A' }} />
              <Bar dataKey="value" fill={accent} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartBox>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Database} label="Total Records" value={data.totalRecords.toLocaleString()} />
        <StatCard icon={Lightbulb} label="Insights" value={data.insights} />
        <StatCard icon={Trophy} label="Average / Peak" value={`${average} / ${highest.month}`} />
        <StatCard icon={TrendingUp} label="Growth (Jan to Jun)" value={`${growth}%`} />
      </div>
    </GlassCard>
  )
}