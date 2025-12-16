'use client';

import { FinancialChart } from '@/components/reports/financial-chart';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockTransactions } from '@/lib/data';
import { eachDayOfInterval, eachMonthOfInterval, endOfMonth, format, startOfMonth } from 'date-fns';

export default function ReportsPage() {
  const processData = (
    transactions: typeof mockTransactions,
    interval: 'daily' | 'monthly'
  ) => {
    const sorted = [...transactions].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    if (sorted.length === 0) return [];

    const startDate = new Date(sorted[0].date);
    const endDate = new Date(sorted[sorted.length - 1].date);
    
    let intervalFunc, formatFunc;

    if (interval === 'daily') {
      intervalFunc = eachDayOfInterval;
      formatFunc = 'dd MMM';
    } else {
      intervalFunc = (interval: {start: Date, end: Date}) => eachMonthOfInterval({ start: startOfMonth(interval.start), end: endOfMonth(interval.end) });
      formatFunc = 'MMM yyyy';
    }

    const allIntervals = intervalFunc({ start: startDate, end: endDate });

    const dataMap = new Map<string, { pemasukan: number; pengeluaran: number }>();

    allIntervals.forEach(date => {
      const key = format(date, formatFunc);
      dataMap.set(key, { pemasukan: 0, pengeluaran: 0 });
    });

    sorted.forEach(tx => {
      const key = format(new Date(tx.date), formatFunc);
      const current = dataMap.get(key);
      if (current) {
        if (tx.type === 'income') {
          current.pemasukan += tx.amount;
        } else {
          current.pengeluaran += tx.amount;
        }
      }
    });

    return Array.from(dataMap.entries()).map(([name, values]) => ({ name, ...values }));
  };

  const dailyData = processData(mockTransactions, 'daily');
  const monthlyData = processData(mockTransactions, 'monthly');

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Laporan Keuangan</h1>
        <p className="text-muted-foreground">
          Analisis performa keuangan UMKM Anda secara harian dan bulanan.
        </p>
      </div>

      <Tabs defaultValue="monthly">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="daily">Laporan Harian</TabsTrigger>
          <TabsTrigger value="monthly">Laporan Bulanan</TabsTrigger>
        </TabsList>
        <TabsContent value="daily">
          <Card>
            <CardHeader>
              <CardTitle>Laporan Harian</CardTitle>
              <CardDescription>
                Grafik pemasukan dan pengeluaran harian.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FinancialChart data={dailyData.slice(-30)} />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="monthly">
          <Card>
            <CardHeader>
              <CardTitle>Laporan Bulanan</CardTitle>
              <CardDescription>
                Grafik pemasukan dan pengeluaran bulanan.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FinancialChart data={monthlyData} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
