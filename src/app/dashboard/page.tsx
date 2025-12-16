import { StatsCards } from '@/components/dashboard/stats-cards';
import { OverviewChart } from '@/components/dashboard/overview-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Selamat datang kembali! Berikut ringkasan keuangan UMKM Anda.
        </p>
      </div>
      
      <StatsCards />

      <div className="grid gap-8 lg:grid-cols-2">
        <OverviewChart />
        <RecentTransactions />
      </div>
    </div>
  );
}
