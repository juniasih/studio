'use client';

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid
} from 'recharts';

interface ChartData {
  name: string;
  pemasukan: number;
  pengeluaran: number;
}

export function FinancialChart({ data }: { data: ChartData[] }) {
  if (data.length === 0) {
    return <div className="flex h-[400px] items-center justify-center text-muted-foreground">Tidak ada data untuk ditampilkan.</div>;
  }
  
  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="name"
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) =>
            new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
              notation: 'compact',
            }).format(value)
          }
        />
        <Tooltip
          formatter={(value: number) =>
            new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
            }).format(value)
          }
          contentStyle={{
            backgroundColor: 'hsl(var(--card))',
            borderColor: 'hsl(var(--border))',
            borderRadius: 'var(--radius)'
          }}
          cursor={{ fill: 'hsl(var(--accent))' }}
        />
        <Legend wrapperStyle={{ paddingTop: '20px' }} />
        <Bar
          dataKey="pemasukan"
          fill="hsl(var(--primary))"
          radius={[4, 4, 0, 0]}
          name="Pemasukan"
        />
        <Bar
          dataKey="pengeluaran"
          fill="hsl(var(--secondary))"
          radius={[4, 4, 0, 0]}
          name="Pengeluaran"
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
