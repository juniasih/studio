import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Download, Share2 } from 'lucide-react';

export default function PaymentPage() {
  const qrImage = PlaceHolderImages.find((img) => img.id === 'qr-code-payment');

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">QR Pembayaran</h1>
        <p className="text-muted-foreground">
          Tunjukkan QR code ini kepada pelanggan untuk menerima pembayaran digital.
        </p>
      </div>

      <div className="flex justify-center">
        <Card className="w-full max-w-sm text-center">
          <CardHeader>
            <CardTitle className="text-2xl">Pindai untuk Membayar</CardTitle>
            <CardDescription>UMKM: Warung Sejahtera</CardDescription>
          </CardHeader>
          <CardContent>
            {qrImage && (
              <div className="relative mx-auto h-64 w-64 rounded-lg overflow-hidden shadow-inner border">
                <Image
                  src={qrImage.imageUrl}
                  alt={qrImage.description}
                  data-ai-hint={qrImage.imageHint}
                  fill
                  style={{ objectFit: 'cover' }}
                  priority
                />
              </div>
            )}
            <p className="mt-4 text-sm text-muted-foreground">
              Ini adalah QR code statis. Jumlah pembayaran diinput oleh pelanggan.
            </p>
          </CardContent>
          <CardFooter className="flex justify-center gap-4">
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Unduh QR
            </Button>
            <Button variant="outline">
              <Share2 className="mr-2 h-4 w-4" />
              Bagikan
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
