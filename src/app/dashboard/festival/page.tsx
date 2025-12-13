'use client';

import { generateProducts } from '@/lib/data';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';
import useFestivalStore from '@/hooks/use-festival-store';
import { Flame, Tag, Clock } from 'lucide-react';

export default function FestivalPage() {
  const {
    isActive,
    days,
    hours,
    discount,
    productIds,
    toggleIsActive,
    setDuration,
    setDiscount,
    toggleProduct,
  } = useFestivalStore();

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    setAllProducts(generateProducts());
  }, []);

  const handleSave = () => {
    toast({
      title: 'موفقیت',
      description: 'تنظیمات جشنواره با موفقیت ذخیره شد.',
    });
  };

  const festivalProducts = allProducts.filter(p => productIds.includes(p.id));

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Flame className="h-6 w-6 text-primary" />
            <CardTitle>مدیریت جشنواره فروش</CardTitle>
          </div>
          <CardDescription>
            جشنواره فروش ویژه را فعال کرده و محصولات و تخفیف‌ها را مدیریت کنید.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center space-x-2 space-x-reverse rounded-lg border p-4">
            <Switch
              id="festival-status"
              checked={isActive}
              onCheckedChange={toggleIsActive}
            />
            <Label htmlFor="festival-status" className="text-lg font-semibold cursor-pointer">
              {isActive ? 'جشنواره فعال است' : 'جشنواره غیرفعال است'}
            </Label>
          </div>

          {isActive && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <CardTitle className="text-xl">زمان‌بندی جشنواره</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Input
                      id="days"
                      type="number"
                      min="0"
                      className="w-24"
                      value={days}
                      onChange={(e) => setDuration(Number(e.target.value), hours)}
                    />
                    <Label htmlFor="days">روز</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Input
                      id="hours"
                      type="number"
                      min="0"
                      max="23"
                      className="w-24"
                      value={hours}
                      onChange={(e) => setDuration(days, Number(e.target.value))}
                    />
                    <Label htmlFor="hours">ساعت</Label>
                  </div>
                </CardContent>
              </Card>

              <Card>
                 <CardHeader>
                   <div className="flex items-center gap-2">
                    <Tag className="h-5 w-5 text-muted-foreground" />
                    <CardTitle className="text-xl">درصد تخفیف</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex items-center gap-2">
                  <Input
                    id="discount"
                    type="number"
                    min="1"
                    max="99"
                    className="w-24"
                    value={discount}
                    onChange={(e) => setDiscount(Number(e.target.value))}
                  />
                  <Label htmlFor="discount">%</Label>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">انتخاب محصولات جشنواره</CardTitle>
                  <CardDescription>محصولاتی که می‌خواهید در جشنواره باشند را انتخاب کنید.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="max-h-96 overflow-y-auto border rounded-lg">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[50px]"></TableHead>
                          <TableHead>نام محصول</TableHead>
                          <TableHead>کد</TableHead>
                          <TableHead className="text-left">قیمت اصلی</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {allProducts.map((product) => (
                          <TableRow key={product.id}>
                            <TableCell>
                              <Checkbox
                                checked={productIds.includes(product.id)}
                                onCheckedChange={() => toggleProduct(product.id)}
                              />
                            </TableCell>
                            <TableCell className="font-medium">{product.name}</TableCell>
                            <TableCell>{product.productCode}</TableCell>
                            <TableCell className="text-left">
                              {product.price ? `${new Intl.NumberFormat('fa-IR').format(product.price)} تومان` : 'نامشخص'}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} size="lg">
          ذخیره تغییرات
        </Button>
      </div>
    </div>
  );
}
