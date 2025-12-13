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
  province: z.string().min(2, { message: 'نام استان باید حداقل ۲ حرف داشته باشد.' }),
  city: z.string().min(2, { message: 'نام شهر باید حداقل ۲ حرف داشته باشد.' }),
  streetAddress: z.string().min(5, { message: 'آدرس پستی باید حداقل ۵ حرف داشته باشد.' }),
  buildingNumber: z.string().min(1, { message: 'پلاک را وارد کنید.' }),
  postalCode: z.string().regex(/^\d{10}$/, { message: 'کد پستی باید ۱۰ رقم باشد.' }),
});

export default function CheckoutPage() {
  const { items, getTotalPrice, clearCart } = useCartStore();
  const router = useRouter();
  const { toast } = useToast();
  
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
    const currentItems = useCartStore.getState().items;
    if (currentItems.length === 0) {
      router.replace('/products');
    }
  }, [router]);
  
  const form = useForm<z.infer<typeof checkoutSchema>>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      phone: '',
      province: '',
      city: '',
      streetAddress: '',
      buildingNumber: '',
      postalCode: '',
    },
  });

  function onSubmit(values: z.infer<typeof checkoutSchema>) {
    console.log('Order submitted:', {
      customer: values,
      items: items,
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

  if (!isClient || items.length === 0) {
    return (
        <div className="text-center py-20">
            <h2 className="mt-4 text-2xl font-bold">در حال بارگذاری...</h2>
        </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>اطلاعات ارسال</CardTitle>
            <CardDescription>اطلاعات خود را برای ارسال سفارش وارد کنید.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form id="checkout-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                 <div className="grid sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="province"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>استان</FormLabel>
                          <FormControl>
                            <Input placeholder="مثال: تهران" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>شهر</FormLabel>
                          <FormControl>
                            <Input placeholder="مثال: تهران" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                </div>
                <FormField
                  control={form.control}
                  name="streetAddress"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>آدرس پستی</FormLabel>
                      <FormControl>
                        <Textarea placeholder="خیابان اصلی، کوچه، فرعی و ..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="buildingNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>پلاک</FormLabel>
                          <FormControl>
                            <Input placeholder="پلاک ساختمان" {...field} />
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
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-1">
        <Card className="sticky top-8">
          <CardHeader>
            <CardTitle>خلاصه سفارش</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2">
              {items.map(item => (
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
            <Button type="submit" form="checkout-form" className="w-full">
              پرداخت و ثبت نهایی سفارش
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
