// 최근 6개월 값을 작은 선 그래프로 보여 준다
function Sparkline({ data, color }) {
  const min = Math.min(...data)
  const range = Math.max(...data) - min || 1
  const points = data.map((v, i) => `${(i / (data.length - 1)) * 100},${34 - ((v - min) / range) * 30}`).join(' ')

  return (
    <svg viewBox="0 0 100 36" preserveAspectRatio="none" className={`w-[96px] h-[40px] shrink-0 ${color}`} aria-hidden="true">
      <polygon points={`0,36 ${points} 100,36`} fill="currentColor" opacity="0.12" />
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  )
}

export default function KPICard({ icon, value, label, change, note, trend, color = 'tech-blue' }) {
  const isPositive = change >= 0

  const colorMap = {
    'tech-blue': { bg: 'bg-tech-blue-light', text: 'text-tech-blue' },
    'amber': { bg: 'bg-amber-100', text: 'text-amber-600' },
    'green': { bg: 'bg-emerald-100', text: 'text-emerald-600' },
    'purple': { bg: 'bg-purple-100', text: 'text-purple-600' },
  }

  const c = colorMap[color] || colorMap['tech-blue']

  return (
    <div className="bg-white rounded-2xl p-[20px] shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-[10px]">
        <div className={`w-[36px] h-[36px] rounded-[10px] ${c.bg} ${c.text} flex items-center justify-center text-[20px]`}>
          {icon}
        </div>
        <span className="text-[14px] font-semibold text-gray-600">{label}</span>
      </div>
      <div className="flex items-end justify-between gap-[12px] mt-[14px]">
        <span className="text-[34px] leading-none font-bold text-navy">{value}</span>
        {trend && <Sparkline data={trend} color={c.text} />}
      </div>
      <div className="flex items-center gap-[8px] mt-[14px] pt-[12px] border-t border-gray-100 text-[13px]">
        <span className={`font-semibold ${isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
          {isPositive ? '▲' : '▼'} {Math.abs(change)}%
        </span>
        <span className="text-gray-500">{note}</span>
      </div>
    </div>
  )
}
