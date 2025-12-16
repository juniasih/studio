'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';

const data = [
  { name: 'Jan', pemasukan: 4000, pengeluaran: 2400 },
  { name: 'Feb', pemasukan: 3000, pengeluaran: 1398 },
  { name: 'Mar', pemasukan: 2000, pengeluaran: 9800 },
  { name: 'Apr', pemasukan: 2780, pengeluaran: 3908 },
  { name: 'Mei', pemasukan: 1890, pengeluaran: 4800 },
  { name: 'Jun', pemasukan: 2390, pengeluaran: 3800 },
];

export function OverviewChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ringkasan Keuangan</CardTitle>
        <CardDescription>Pemasukan vs Pengeluaran 6 bulan terakhir</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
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
              tickFormatter={(value) => `Rp${value / 1000}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                borderColor: 'hsl(var(--border))',
              }}
            />
            <Bar dataKey="pemasukan" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Pemasukan"/>
            <Bar dataKey="pengeluaran" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} name="Pengeluaran"/>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
