'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft, CheckCircle, Truck, Wrench, Flame, Clock } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import useFestivalStore from '@/hooks/use-festival-store';
import { generateProducts } from '@/lib/data';
import type { Product } from '@/lib/types';
import { useState, useEffect } from 'react';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';

const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');
const categoryImages = {
  'سیت': PlaceHolderImages.find(img => img.id === 'product-seat'),
  'گیت': PlaceHolderImages.find(img => img.id === 'product-gate'),
  'سرسیلندر': PlaceHolderImages.find(img => img.id === 'product-cylinder-head'),
};

const categories = [
  { name: 'سیت‌ها', description: 'انواع سیت دود و هوا برای خودروهای مختلف', image: categoryImages['سیت'] },
  { name: 'گیت‌ها', description: 'گیت‌های با کیفیت برای موتورهای بنزینی و دیزل', image: categoryImages['گیت'] },
  { name: 'سرسیلندر', description: 'سرسیلندرهای کامل و لخت با ضمانت کیفیت', image: categoryImages['سرسیلندر'] },
];

const features = [
  { icon: <CheckCircle className="h-10 w-10 text-accent" />, title: 'کیفیت تضمین‌شده', description: 'محصولات ما با بالاترین استانداردها تولید می‌شوند.' },
  { icon: <Truck className="h-10 w-10 text-accent" />, title: 'ارسال سریع', description: 'سفارشات شما در کوتاه‌ترین زمان ممکن ارسال می‌گردد.' },
  { icon: <Wrench className="h-10 w-10 text-accent" />, title: 'پشتیبانی فنی', description: 'تیم متخصص ما آماده پاسخگویی به سوالات شماست.' },
];


function FestivalSection() {
  const { isActive, days, hours, discount, productIds } = useFestivalStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setProducts(generateProducts());
  }, []);

  useEffect(() => {
    if (!isActive || !isClient) return;

    const totalSeconds = (days * 24 * 60 * 60) + (hours * 60 * 60);
    let remainingSeconds = totalSeconds;

    // Set initial time immediately
    if (remainingSeconds > 0) {
      const d = Math.floor(remainingSeconds / (3600 * 24));
      const h = Math.floor((remainingSeconds % (3600 * 24)) / 3600);
      const m = Math.floor((remainingSeconds % 3600) / 60);
      const s = Math.floor(remainingSeconds % 60);
      setTimeLeft({ days: d, hours: h, minutes: m, seconds: s });
    }

    const interval = setInterval(() => {
      remainingSeconds -= 1;
      if (remainingSeconds < 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      
      const d = Math.floor(remainingSeconds / (3600 * 24));
      const h = Math.floor((remainingSeconds % (3600 * 24)) / 3600);
      const m = Math.floor((remainingSeconds % 3600) / 60);
      const s = Math.floor(remainingSeconds % 60);
      
      setTimeLeft({ days: d, hours: h, minutes: m, seconds: s });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, days, hours, isClient]);

  if (!isActive || productIds.length === 0 || !isClient) {
    return null;
  }

  const festivalProducts = products.filter(p => productIds.includes(p.id));

  return (
    <section className="bg-destructive/10 border-2 border-dashed border-destructive rounded-lg p-6 sm:p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold font-headline text-destructive flex items-center justify-center gap-2">
          <Flame className="h-8 w-8" />
          جشنواره فروش ویژه
        </h2>
        <p className="text-muted-foreground mt-2">محصولات منتخب با تخفیف استثنایی!</p>
        <div className="mt-4 bg-card p-3 rounded-lg max-w-sm mx-auto">
            <div className="flex items-center justify-center gap-1 sm:gap-2 text-sm sm:text-xl font-bold font-mono">
                <Clock className="h-6 w-6 text-primary"/>
                <div className="flex gap-1 items-baseline"><span>{String(timeLeft.days).padStart(2, '0')}</span><span className="text-xs">روز</span></div>:
                <div className="flex gap-1 items-baseline"><span>{String(timeLeft.hours).padStart(2, '0')}</span><span className="text-xs">ساعت</span></div>:
                <div className="flex gap-1 items-baseline"><span>{String(timeLeft.minutes).padStart(2, '0')}</span><span className="text-xs">دقیقه</span></div>:
                <div className="flex gap-1 items-baseline"><span>{String(timeLeft.seconds).padStart(2, '0')}</span><span className="text-xs">ثانیه</span></div>
            </div>
        </div>
      </div>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
          direction: 'rtl',
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4 pb-4">
          {festivalProducts.map((product) => {
            const discountedPrice = product.price ? product.price * (1 - discount / 100) : null;
            return (
              <CarouselItem key={product.id} className="pl-4 basis-4/5 sm:basis-1/2 md:basis-1/2 lg:basis-1/3">
                 <Link href={`/products/${product.id}`} className="h-full block">
                    <Card className="hover:shadow-xl transition-shadow duration-300 group bg-card flex overflow-hidden h-full">
                        <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0">
                          <Image
                            src={product.imageUrl}
                            alt={product.name}
                            fill
                            className="object-cover"
                            data-ai-hint={product.imageHint}
                          />
                           <div className="absolute top-1 left-1 bg-destructive text-destructive-foreground font-bold text-xs sm:text-sm p-1 sm:p-1.5 rounded-full leading-none">
                              <span>%{discount}</span>
                          </div>
                        </div>
                    <div className="p-2 sm:p-3 flex flex-col justify-center">
                      <CardTitle className="font-headline text-sm sm:text-base truncate">{product.name}</CardTitle>
                      <CardDescription className="text-muted-foreground text-xs sm:text-sm mt-1">{product.carModel}</CardDescription>
                      <div className="mt-2">
                        {product.price && discountedPrice && (
                           <p className="text-xs text-muted-foreground line-through">{new Intl.NumberFormat('fa-IR').format(product.price)} تومان</p>
                        )}
                        <p className="text-base sm:text-lg font-bold text-primary">
                            {discountedPrice ? `${new Intl.NumberFormat('fa-IR').format(discountedPrice)} تومان` : 'قیمت ویژه'}
                        </p>
                      </div>
                    </div>
                  </Card>
                </Link>
              </CarouselItem>
            )
          })}
        </CarouselContent>
      </Carousel>
    </section>
  );
}


export default function HomePage() {
  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[350px] sm:min-h-[400px] rounded-lg overflow-hidden -mt-8 -mx-4 sm:-mx-6 lg:-mx-8">
        {heroImage && 
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        }
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative h-full flex flex-col items-center justify-center text-center text-primary-foreground p-4">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold font-headline tracking-tight">AutoPartHub</h1>
          <p className="mt-4 text-base sm:text-lg md:text-xl max-w-2xl">
            تولیدکننده پیشرو قطعات موتور خودرو با کیفیت و استاندارد جهانی
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/products">
              مشاهده محصولات
              <ArrowLeft className="mr-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Festival Section */}
      <FestivalSection />

      {/* Categories Section */}
      <section>
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 font-headline">دسته‌بندی محصولات</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {categories.map((category) => (
            <Link key={category.name} href="/products">
              <Card className="hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
                <CardHeader className="p-0">
                  {category.image && 
                    <div className="relative h-40 sm:h-48">
                      <Image
                        src={category.image.imageUrl}
                        alt={category.image.description}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        data-ai-hint={category.image.imageHint}
                      />
                    </div>
                  }
                </CardHeader>
                <CardContent className="p-4 sm:p-6">
                  <CardTitle className="font-headline text-lg sm:text-xl">{category.name}</CardTitle>
                  <p className="text-muted-foreground text-sm mt-2">{category.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-card p-6 sm:p-8 rounded-lg">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 font-headline">چرا ما را انتخاب کنید؟</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {features.map((feature) => (
            <div key={feature.title} className="flex flex-col items-center">
              {feature.icon}
              <h3 className="mt-4 text-lg sm:text-xl font-bold font-headline">{feature.title}</h3>
              <p className="mt-2 text-sm sm:text-base text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
