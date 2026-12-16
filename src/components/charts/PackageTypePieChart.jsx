import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { RECHARTS_COLORS } from '../../utils/constants'

export default function PackageTypePieChart({ data }) {
  const total = data.reduce((sum, d) => sum + d.value, 0)
  const top = data.reduce((a, b) => (b.value > a.value ? b : a))
  const percent = v => Math.round((v / total) * 100)

  return (
    <div className="flex flex-col sm:flex-row items-center gap-[20px]">
      <div className="relative w-full sm:w-1/2">
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={72} outerRadius={108} paddingAngle={2} dataKey="value">
              {data.map((d, index) => (
                <Cell key={d.name} fill={RECHARTS_COLORS[index % RECHARTS_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-[28px] leading-none font-bold text-navy">{percent(top.value)}%</span>
          <span className="text-[13px] text-gray-500 mt-[4px]">{top.name}</span>
        </div>
      </div>
      <ul className="w-full sm:w-1/2 list-none m-0 p-0">
        {data.map((d, index) => (
          <li key={d.name} className="flex items-center gap-[10px] py-[7px] border-b border-gray-100 last:border-b-0 text-[14px]">
            <span className="w-[10px] h-[10px] rounded-full shrink-0" style={{ background: RECHARTS_COLORS[index % RECHARTS_COLORS.length] }} />
            <span className="flex-1 text-gray-700">{d.name}</span>
            <span className="font-semibold text-navy">{percent(d.value)}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
