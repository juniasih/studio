import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { DollarSign, TrendingDown, TrendingUp } from 'lucide-react';

const stats = [
  {
    title: 'Total Pemasukan',
    amount: 'Rp 1.250.000',
    icon: <TrendingUp className="h-5 w-5 text-green-500" />,
    change: '+20.1% dari bulan lalu',
  },
  {
    title: 'Total Pengeluaran',
    amount: 'Rp 450.230',
    icon: <TrendingDown className="h-5 w-5 text-red-500" />,
    change: '+15.2% dari bulan lalu',
  },
  {
    title: 'Keuntungan Bersih',
    amount: 'Rp 799.770',
    icon: <DollarSign className="h-5 w-5 text-muted-foreground" />,
    change: '+22.5% dari bulan lalu',
  },
];

export function StatsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.amount}</div>
            <p className="text-xs text-muted-foreground">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
