'use client';

import Link from 'next/link';
import { generateProducts } from '@/lib/data';
import type { Product } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useEffect, useState } from 'react';

function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <Link href={`/products/${product.id}`}>
            <div className="relative h-48 w-full bg-secondary">
                <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                data-ai-hint={product.imageHint}
                />
            </div>
            <div className="p-4">
                <h3 className="font-bold text-lg truncate">{product.name}</h3>
                <p className="text-sm text-muted-foreground">{product.carModel}</p>
                <div className="mt-4 flex items-center justify-between">
                <p className="text-lg font-semibold text-accent">
                    {product.price ? `${new Intl.NumberFormat('fa-IR').format(product.price)} تومان` : 'قیمت روز'}
                </p>
                <Button size="sm" variant="outline">مشاهده</Button>
                </div>
            </div>
      </Link>
    </Card>
  );
}

function Filters({ products }: { products: Product[] }) {
  const categories = [...new Set(products.map(p => p.type))];
  const carModels = [...new Set(products.map(p => p.carModel))].slice(0, 10); // show top 10 for demo

  return (
    <aside className="lg:col-span-1 space-y-6 lg:sticky lg:top-8">
        <Card>
            <CardHeader>
                <CardTitle className="text-lg">جستجو</CardTitle>
            </CardHeader>
            <CardContent>
                <Input placeholder="نام یا کد محصول..." />
            </CardContent>
        </Card>
        
        <Accordion type="multiple" className="w-full" defaultValue={['categories', 'models']}>
            <Card>
                <AccordionItem value="categories" className="border-b-0">
                    <AccordionTrigger className="px-6 py-4 text-lg font-semibold">
                        دسته‌بندی
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-4">
                        <div className="space-y-2">
                        {categories.map(category => (
                            <div key={category} className="flex items-center space-x-2 space-x-reverse">
                            <Checkbox id={`cat-${category}`} />
                            <Label htmlFor={`cat-${category}`} className="flex-1 cursor-pointer">{category}</Label>
                            </div>
                        ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Card>
            <Card>
                <AccordionItem value="models" className="border-b-0">
                    <AccordionTrigger className="px-6 py-4 text-lg font-semibold">
                        مدل خودرو
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-4">
                        <div className="space-y-2">
                        {carModels.map(model => (
                            <div key={model} className="flex items-center space-x-2 space-x-reverse">
                            <Checkbox id={`model-${model}`} />
                            <Label htmlFor={`model-${model}`} className="flex-1 cursor-pointer">{model}</Label>
                            </div>
                        ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Card>
        </Accordion>
    </aside>
  );
}


export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(generateProducts());
  }, []);

  if (products.length === 0) {
    return <div>در حال بارگذاری محصولات...</div>
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <Filters products={products} />
      <main className="lg:col-span-3">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold font-headline">کاتالوگ محصولات</h1>
          <Select defaultValue="newest">
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="مرتب‌سازی بر اساس" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">جدیدترین</SelectItem>
              <SelectItem value="price-asc">ارزان‌ترین</SelectItem>
              <SelectItem value="price-desc">گران‌ترین</SelectItem>
              <SelectItem value="name-asc">نام (صعودی)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </div>
  );
}
