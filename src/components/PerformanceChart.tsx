import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Bar, BarChart, Cell } from "recharts";

interface PortfolioChartProps {
  data: Record<string, string | number>[];
  dataKey: string;
  color?: string;
  yAxisFormatter?: (value: number | string) => string;
}

export default function PortfolioChart({ 
  data, 
  dataKey, 
  color = "#0a0a2e", 
  yAxisFormatter = (v) => v 
}: PortfolioChartProps) {
  return (
    <div className="w-full h-[300px] mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis 
            dataKey="month" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }}
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }}
            tickFormatter={yAxisFormatter}
            domain={[0, 100]}
          />
          <Tooltip 
            cursor={{ fill: '#f8fafc' }}
            contentStyle={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.95)', 
              backdropFilter: 'blur(12px)',
              borderRadius: '16px', 
              border: '1px solid #f1f5f9',
              boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)',
              padding: '12px'
            }}
            itemStyle={{ color: '#0a0a2e', fontWeight: 'bold', fontSize: '13px' }}
          />
          <Bar 
            dataKey={dataKey} 
            radius={[6, 6, 0, 0]} 
            barSize={40}
            animationDuration={1500}
          >
            {data.map((_entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={index === data.length - 1 ? color : '#e2e8f0'} 
                className="transition-all hover:opacity-80"
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
