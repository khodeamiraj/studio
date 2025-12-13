import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, CheckCircle, Truck, Wrench } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] rounded-lg overflow-hidden -mt-8 -mx-8">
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
          <h1 className="text-4xl md:text-6xl font-extrabold font-headline tracking-tight">AutoPartHub</h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl">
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

      {/* Categories Section */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-8 font-headline">دسته‌بندی محصولات</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link key={category.name} href="/products">
              <Card className="hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
                <CardHeader className="p-0">
                  {category.image && 
                    <div className="relative h-48">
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
                <CardContent className="p-6">
                  <CardTitle className="font-headline">{category.name}</CardTitle>
                  <p className="text-muted-foreground mt-2">{category.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-card p-8 rounded-lg">
        <h2 className="text-3xl font-bold text-center mb-8 font-headline">چرا ما را انتخاب کنید؟</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {features.map((feature) => (
            <div key={feature.title} className="flex flex-col items-center">
              {feature.icon}
              <h3 className="mt-4 text-xl font-bold font-headline">{feature.title}</h3>
              <p className="mt-2 text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
