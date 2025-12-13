'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { generateProducts } from '@/lib/data';
import type { Product } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableRow, TableHead, TableHeader } from '@/components/ui/table';
import { ShoppingCart, Plus, Minus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import useCartStore from '@/hooks/use-cart-store';

export default function ProductDetailPage() {
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const params = useParams();
  const router = useRouter();
  const { id } = params;
  const { addToCart } = useCartStore();

  useEffect(() => {
    if (id) {
      const allProducts = generateProducts();
      const foundProduct = allProducts.find((p) => p.id === id);
      setProduct(foundProduct || null);
    }
  }, [id]);
  
  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    router.push('/cart');
  };

  if (!product) {
    return <div>در حال بارگذاری اطلاعات محصول...</div>;
  }

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { text: 'ناموجود', variant: 'destructive' as const };
    if (stock <= 20) return { text: 'رو به اتمام', variant: 'secondary' as const };
    return { text: 'موجود', variant: 'default' as const };
  };
  
  const handleQuantityChange = (amount: number) => {
    setQuantity(prev => {
        const newQuantity = prev + amount;
        if (newQuantity < 1) return 1;
        if (newQuantity > product.stock) return product.stock;
        return newQuantity;
    })
  }

  const stockStatus = getStockStatus(product.stock);

  const techSpecs = [
    { label: 'کد محصول', value: product.productCode },
    { label: 'قطر خارجی (mm)', value: product.outerDiameter },
    { label: 'قطر داخلی (mm)', value: product.innerDiameter },
    { label: 'ارتفاع (mm)', value: product.height },
  ].filter(spec => spec.value);


  return (
    <Card className="overflow-hidden">
      <div className="grid md:grid-cols-2 gap-0 md:gap-8">
        <div className="relative h-64 sm:h-96 md:h-full md:min-h-[300px]">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
            data-ai-hint={product.imageHint}
          />
        </div>
        
        <div className="flex flex-col p-4 sm:p-8">
          <CardHeader className="p-0">
            <CardTitle className="text-2xl sm:text-3xl font-bold font-headline">{product.name}</CardTitle>
            <CardDescription className="text-base sm:text-lg text-muted-foreground mt-2">{product.carModel}</CardDescription>
          </CardHeader>

          <CardContent className="p-0 mt-6 flex-grow">
            <div className="flex items-center gap-4">
              <p className="text-2xl sm:text-3xl font-bold text-accent">
                {product.price ? `${new Intl.NumberFormat('fa-IR').format(product.price)} تومان` : 'تماس بگیرید'}
              </p>
              <Badge variant={stockStatus.variant} className="text-sm px-3 py-1">
                {stockStatus.text}
              </Badge>
            </div>
            
            {techSpecs.length > 0 && (
                <div className="mt-8">
                    <h3 className="text-xl font-bold mb-4">مشخصات فنی</h3>
                    <div className="border rounded-lg overflow-hidden">
                        <Table>
                            <TableBody>
                            {techSpecs.map(spec => (
                                <TableRow key={spec.label}>
                                    <TableHead className="w-[150px] sm:w-[180px] bg-muted/50">{spec.label}</TableHead>
                                    <TableCell className="font-mono text-left">{spec.value}</TableCell>
                                </TableRow>
                            ))}
                            </TableBody>
                        </Table>
                    </div>
                </div>
            )}
          </CardContent>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <div className="flex items-center">
                <Button size="icon" variant="outline" onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>
                    <Minus className="h-4 w-4" />
                </Button>
                <Input
                    type="number"
                    className="w-16 text-center mx-2"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, Number(e.target.value))))}
                    min="1"
                    max={product.stock}
                />
                <Button size="icon" variant="outline" onClick={() => handleQuantityChange(1)} disabled={quantity >= product.stock}>
                    <Plus className="h-4 w-4" />
                </Button>
            </div>
            <Button size="lg" className="flex-grow text-lg" disabled={product.stock === 0} onClick={handleAddToCart}>
              <ShoppingCart className="ml-2 h-5 w-5" />
              افزودن به سبد خرید
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
