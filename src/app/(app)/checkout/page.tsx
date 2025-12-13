'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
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
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import useCartStore from '@/hooks/use-cart-store';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';
import type { CartItem } from '@/lib/types';


const checkoutSchema = z.object({
  firstName: z.string().min(2, { message: 'نام باید حداقل ۲ حرف داشته باشد.' }),
  lastName: z.string().min(2, { message: 'نام خانوادگی باید حداقل ۲ حرف داشته باشد.' }),
  phone: z.string().regex(/^09\d{9}$/, { message: 'شماره موبایل معتبر نیست.' }),
  address: z.string().min(10, { message: 'آدرس باید حداقل ۱۰ حرف داشته باشد.' }),
  postalCode: z.string().regex(/^\d{10}$/, { message: 'کد پستی باید ۱۰ رقم باشد.' }),
});

export default function CheckoutPage() {
  const { items, getTotalPrice, clearCart } = useCartStore();
  const router = useRouter();
  const { toast } = useToast();
  
  // Client-side state to prevent hydration errors
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  
  useEffect(() => {
    const currentItems = useCartStore.getState().items;
    if (currentItems.length === 0) {
      router.replace('/products');
    } else {
      setCartItems(currentItems);
    }
  }, [router]);
  
  const form = useForm<z.infer<typeof checkoutSchema>>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      phone: '',
      address: '',
      postalCode: '',
    },
  });

  function onSubmit(values: z.infer<typeof checkoutSchema>) {
    console.log('Order submitted:', {
      customer: values,
      items: cartItems,
      total: getTotalPrice(),
    });
    
    toast({
      title: 'سفارش شما با موفقیت ثبت شد',
      description: 'سفارش شما برای پردازش ارسال شد. از خرید شما متشکریم!',
    });

    clearCart();
    router.push('/');
  }

  const totalPrice = getTotalPrice();

  if (cartItems.length === 0) {
    return null; // Or a loading indicator
  }

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>اطلاعات ارسال</CardTitle>
            <CardDescription>اطلاعات خود را برای ارسال سفارش وارد کنید.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>نام</FormLabel>
                        <FormControl>
                          <Input placeholder="نام خود را وارد کنید" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>نام خانوادگی</FormLabel>
                        <FormControl>
                          <Input placeholder="نام خانوادگی خود را وارد کنید" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>شماره موبایل</FormLabel>
                      <FormControl>
                        <Input placeholder="مثال: 09123456789" {...field} />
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
                      <FormLabel>آدرس کامل</FormLabel>
                      <FormControl>
                        <Textarea placeholder="آدرس دقیق خود را برای ارسال وارد کنید" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="postalCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>کد پستی</FormLabel>
                      <FormControl>
                        <Input placeholder="کد پستی ۱۰ رقمی بدون خط تیره" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>خلاصه سفارش</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2">
              {cartItems.map(item => (
                <li key={item.product.id} className="flex justify-between items-center text-sm">
                  <span className="truncate pr-2">{item.product.name} (x{item.quantity})</span>
                  <span className="font-mono whitespace-nowrap">{new Intl.NumberFormat('fa-IR').format((item.product.price || 0) * item.quantity)} تومان</span>
                </li>
              ))}
            </ul>
            <div className="border-t pt-4 flex justify-between font-bold text-lg">
              <span>جمع کل:</span>
              <span>{new Intl.NumberFormat('fa-IR').format(totalPrice)} تومان</span>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" form="checkout-form" className="w-full" onClick={form.handleSubmit(onSubmit)}>
              پرداخت و ثبت نهایی سفارش
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
