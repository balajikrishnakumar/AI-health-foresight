import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { DiseaseRisk } from '@/types/health';

interface RiskChartProps {
  data: DiseaseRisk[];
}

export function RiskChart({ data }: RiskChartProps) {
  const chartData = data.map(item => ({
    name: item.disease,
    risk: item.risk,
    level: item.level,
  }));

  const getBarColor = (level: string) => {
    switch (level) {
      case 'low':
        return 'hsl(152, 70%, 42%)';
      case 'moderate':
        return 'hsl(38, 92%, 55%)';
      case 'high':
        return 'hsl(0, 72%, 55%)';
      default:
        return 'hsl(187, 85%, 38%)';
    }
  };

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 10, right: 30, left: 80, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="hsl(200, 25%, 90%)" />
          <XAxis 
            type="number" 
            domain={[0, 100]} 
            tickFormatter={(value) => `${value}%`}
            stroke="hsl(210, 15%, 50%)"
            fontSize={12}
          />
          <YAxis 
            type="category" 
            dataKey="name" 
            stroke="hsl(210, 15%, 50%)"
            fontSize={12}
            width={75}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(0, 0%, 100%)',
              border: '1px solid hsl(200, 25%, 90%)',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
            }}
            formatter={(value: number) => [`${value}%`, 'Risk Level']}
          />
          <Bar 
            dataKey="risk" 
            radius={[0, 4, 4, 0]}
            maxBarSize={35}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry.level)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
