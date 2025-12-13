'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Plus, Minus, Trash2, ShoppingCart, ArrowLeft } from 'lucide-react';
import useCartStore from '@/hooks/use-cart-store';
import { CartItem } from '@/lib/types';
import { Separator } from '@/components/ui/separator';

function CartItemCard({ item }: { item: CartItem }) {
  const { updateQuantity, removeFromCart } = useCartStore();

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity > item.product.stock) {
      updateQuantity(item.product.id, item.product.stock);
    } else {
      updateQuantity(item.product.id, newQuantity);
    }
  };

  const itemTotal = (item.product.price || 0) * item.quantity;

  return (
    <Card className="overflow-hidden">
      <div className="flex gap-4">
        <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0">
          <Image
            src={item.product.imageUrl}
            alt={item.product.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1 p-4 flex flex-col">
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-bold sm:text-lg">{item.product.name}</p>
                <p className="text-sm text-muted-foreground">{item.product.carModel}</p>
              </div>
              <Button size="icon" variant="ghost" className="text-destructive flex-shrink-0 -mr-2" onClick={() => removeFromCart(item.product.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
             <p className="text-sm text-muted-foreground mt-2 sm:hidden">
              {item.product.price ? `قیمت واحد: ${new Intl.NumberFormat('fa-IR').format(item.product.price)} تومان` : 'قیمت نامشخص'}
            </p>
          </div>
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center">
              <Button size="icon" variant="outline" onClick={() => handleQuantityChange(item.quantity - 1)}>
                <Minus className="h-4 w-4" />
              </Button>
              <Input
                type="number"
                className="w-16 h-10 text-center mx-2"
                value={item.quantity}
                onChange={(e) => handleQuantityChange(Number(e.target.value))}
                min="1"
                max={item.product.stock}
              />
              <Button size="icon" variant="outline" onClick={() => handleQuantityChange(item.quantity + 1)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground hidden sm:block">جمع کل</p>
              <p className="font-bold sm:text-lg">{`${new Intl.NumberFormat('fa-IR').format(itemTotal)} تومان`}</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}


export default function CartPage() {
  const { items, getTotalPrice } = useCartStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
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
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-4">
        <h1 className="text-2xl font-bold">سبد خرید شما ({items.length} محصول)</h1>
        {items.map((item) => (
          <CartItemCard key={item.product.id} item={item} />
        ))}
      </div>
      <div className="lg:col-span-1">
         <Card>
            <CardHeader>
                <CardTitle>خلاصه سفارش</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between">
                    <span>جمع محصولات</span>
                    <span>{new Intl.NumberFormat('fa-IR').format(totalPrice)} تومان</span>
                </div>
                 <div className="flex justify-between">
                    <span>هزینه ارسال</span>
                    <span>وابسته به آدرس</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                    <span>مبلغ نهایی:</span>
                    <span>{new Intl.NumberFormat('fa-IR').format(totalPrice)} تومان</span>
                </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-2">
                <Button asChild size="lg" className="w-full">
                    <Link href="/checkout">ثبت نهایی و پرداخت</Link>
                </Button>
                 <Button asChild variant="outline" size="lg" className="w-full">
                    <Link href="/products">ادامه خرید</Link>
                </Button>
            </CardFooter>
        </Card>
      </div>
    </div>
  );
}
