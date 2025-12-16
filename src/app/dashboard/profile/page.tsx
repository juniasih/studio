'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

const profileSchema = z.object({
  umkmName: z.string().min(1, 'Nama UMKM tidak boleh kosong.'),
  businessType: z.string().min(1, 'Jenis usaha tidak boleh kosong.'),
  address: z.string().min(1, 'Alamat tidak boleh kosong.'),
  phone: z.string().min(10, 'Nomor telepon tidak valid.'),
});

export default function ProfilePage() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      umkmName: 'Warung Sejahtera',
      businessType: 'Kuliner',
      address: 'Jl. Merdeka No. 123, Jakarta',
      phone: '081234567890',
    },
  });

  function onSubmit(values: z.infer<typeof profileSchema>) {
    console.log(values);
    toast({
      title: 'Profil Diperbarui!',
      description: 'Informasi UMKM Anda berhasil disimpan.',
      className: 'bg-green-100 border-green-300 text-green-800',
    });
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Profil UMKM</h1>
        <p className="text-muted-foreground">
          Kelola informasi tentang usaha Anda.
        </p>
      </div>
      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle>Informasi Usaha</CardTitle>
              <CardDescription>
                Pastikan informasi ini akurat dan terbaru.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <FormField
                control={form.control}
                name="umkmName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nama UMKM</FormLabel>
                    <FormControl>
                      <Input placeholder="Contoh: Warung Sejahtera" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="businessType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Jenis Usaha</FormLabel>
                    <FormControl>
                      <Input placeholder="Contoh: Kuliner, Fashion, Jasa" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Alamat</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Masukkan alamat lengkap usaha Anda"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nomor Telepon</FormLabel>
                    <FormControl>
                      <Input type="tel" placeholder="08xxxxxxxxxx" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter className="border-t px-6 py-4">
              <Button type="submit">Simpan Perubahan</Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
