'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Plus, Minus, Trash2, ShoppingCart, ArrowLeft } from 'lucide-react';
import useCartStore from '@/hooks/use-cart-store';
import { CartItem } from '@/lib/types';

function CartItemRow({ item }: { item: CartItem }) {
  const { updateQuantity, removeFromCart } = useCartStore();

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity > item.product.stock) {
        // Maybe show a toast? For now, just cap it.
        updateQuantity(item.product.id, item.product.stock);
    } else {
        updateQuantity(item.product.id, newQuantity);
    }
  };

  const itemTotal = (item.product.price || 0) * item.quantity;

  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-4">
          <Image
            src={item.product.imageUrl}
            alt={item.product.name}
            width={64}
            height={64}
            className="rounded-md object-cover"
          />
          <div>
            <p className="font-medium">{item.product.name}</p>
            <p className="text-sm text-muted-foreground">{item.product.carModel}</p>
          </div>
        </div>
      </TableCell>
      <TableCell className="text-center">
        {item.product.price ? `${new Intl.NumberFormat('fa-IR').format(item.product.price)}` : '-'}
      </TableCell>
      <TableCell>
        <div className="flex items-center justify-center">
          <Button size="icon" variant="ghost" onClick={() => handleQuantityChange(item.quantity - 1)}>
            <Minus className="h-4 w-4" />
          </Button>
          <Input
            type="number"
            className="w-16 text-center mx-2"
            value={item.quantity}
            onChange={(e) => handleQuantityChange(Number(e.target.value))}
            min="1"
            max={item.product.stock}
          />
          <Button size="icon" variant="ghost" onClick={() => handleQuantityChange(item.quantity + 1)}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </TableCell>
      <TableCell className="text-center font-medium">
        {`${new Intl.NumberFormat('fa-IR').format(itemTotal)} تومان`}
      </TableCell>
      <TableCell className="text-center">
        <Button size="icon" variant="ghost" className="text-destructive" onClick={() => removeFromCart(item.product.id)}>
          <Trash2 className="h-4 w-4" />
        </Button>
      </TableCell>
    </TableRow>
  );
}

export default function CartPage() {
  const { items, getTotalPrice } = useCartStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  if (!isClient) {
    // Render a loading state or nothing on the server
    return (
        <div className="text-center py-20">
            <ShoppingCart className="mx-auto h-16 w-16 text-muted-foreground animate-pulse" />
            <h2 className="mt-4 text-2xl font-bold">در حال بارگذاری سبد خرید...</h2>
        </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <ShoppingCart className="mx-auto h-16 w-16 text-muted-foreground" />
        <h2 className="mt-4 text-2xl font-bold">سبد خرید شما خالی است</h2>
        <p className="mt-2 text-muted-foreground">به نظر می‌رسد هنوز محصولی به سبد خرید خود اضافه نکرده‌اید.</p>
        <Button asChild className="mt-6">
          <Link href="/products">
            <ArrowLeft className="ml-2 h-4 w-4" />
            بازگشت به فروشگاه
          </Link>
        </Button>
      </div>
    );
  }
  
  const totalPrice = getTotalPrice();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">سبد خرید شما</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>محصول</TableHead>
              <TableHead className="text-center">قیمت واحد</TableHead>
              <TableHead className="text-center">تعداد</TableHead>
              <TableHead className="text-center">جمع کل</TableHead>
              <TableHead><span className="sr-only">حذف</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <CartItemRow key={item.product.id} item={item} />
            ))}
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter className="flex flex-col items-end gap-4 bg-muted/50 p-6">
        <div className="text-xl font-bold">
          <span>مبلغ نهایی: </span>
          <span>{new Intl.NumberFormat('fa-IR').format(totalPrice)} تومان</span>
        </div>
        <div className="flex gap-4">
          <Button asChild variant="outline" size="lg">
             <Link href="/products">ادامه خرید</Link>
          </Button>
          <Button asChild size="lg">
            <Link href="/checkout">ثبت نهایی و پرداخت</Link>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
