import { TransactionTable } from '@/components/transactions/transaction-table';
import { mockTransactions } from '@/lib/data';

export default function TransactionsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Riwayat Transaksi</h1>
        <p className="text-muted-foreground">
          Lihat dan kelola semua pemasukan dan pengeluaran Anda.
        </p>
      </div>
      <TransactionTable data={mockTransactions} />
    </div>
  );
}
