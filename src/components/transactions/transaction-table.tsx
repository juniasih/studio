'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { TransactionForm } from './transaction-form';
import type { Transaction } from '@/lib/types';
import { format } from 'date-fns';

export function TransactionTable({ data }: { data: Transaction[] }) {
  const [filter, setFilter] = React.useState('');
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);

  const filteredData = data.filter(
    (tx) =>
      tx.description.toLowerCase().includes(filter.toLowerCase()) ||
      tx.category.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
      <div className="flex items-center gap-4 p-4">
        <Input
          placeholder="Cari transaksi..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="max-w-sm"
        />
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="ml-auto">
              <PlusCircle className="mr-2 h-4 w-4" />
              Tambah Transaksi
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Tambah Transaksi Baru</DialogTitle>
            </DialogHeader>
            <TransactionForm setDialogOpen={setIsDialogOpen} />
          </DialogContent>
        </Dialog>
      </div>
      <div className="relative w-full overflow-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tanggal</TableHead>
              <TableHead>Deskripsi</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead>Tipe</TableHead>
              <TableHead className="text-right">Jumlah</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.map((tx) => (
              <TableRow key={tx.id}>
                <TableCell>{format(new Date(tx.date), 'dd MMM yyyy')}</TableCell>
                <TableCell className="font-medium">{tx.description}</TableCell>
                <TableCell>{tx.category}</TableCell>
                <TableCell>
                  <Badge
                    variant={tx.type === 'income' ? 'secondary' : 'destructive'}
                    className={
                      tx.type === 'income'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }
                  >
                    {tx.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                  </Badge>
                </TableCell>
                <TableCell
                  className={`text-right font-medium ${
                    tx.type === 'income' ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {tx.type === 'income' ? '+' : '-'}
                  {new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                    minimumFractionDigits: 0,
                  }).format(tx.amount)}
                </TableCell>
              </TableRow>
            ))}
             {filteredData.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                  Tidak ada data.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
