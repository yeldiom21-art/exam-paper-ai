interface StatsCardProps {
  title: string
  value: string
  icon: string
  trend: string
  trendUp: boolean
  bgColor: string
}

export default function StatsCard({ title, value, icon, trend, trendUp, bgColor }: StatsCardProps) {
  return (
    <div className={`bg-gradient-to-br ${bgColor} rounded-lg p-6 text-white shadow-lg`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium opacity-90">{title}</p>
          <p className="text-3xl font-bold mt-1">{value}</p>
        </div>
        <span className="text-3xl">{icon}</span>
      </div>
      <div className="flex items-center gap-1 text-sm">
        <span className={`${trendUp ? "text-green-200" : "text-red-200"}`}>{trendUp ? "↑" : "↓"}</span>
        <span className="opacity-90">{trend}</span>
      </div>
    </div>
  )
}
