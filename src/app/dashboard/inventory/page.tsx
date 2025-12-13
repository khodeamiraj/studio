'use client';

import { generateProducts } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { MoreHorizontal, Edit } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useEffect, useState } from 'react';
import type { Product } from '@/lib/types';
import Link from 'next/link';

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(generateProducts());
  }, []);

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { text: 'ناموجود', variant: 'destructive' as const, progress: 0 };
    if (stock <= 20) return { text: 'رو به اتمام', variant: 'secondary' as const, progress: (stock / 200) * 100 };
    return { text: 'موجود', variant: 'default' as const, progress: Math.min((stock / 200) * 100, 100) };
  };

  if (products.length === 0) {
    return <div>در حال بارگذاری موجودی...</div>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>مدیریت موجودی انبار</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>نام محصول</TableHead>
              <TableHead>کد محصول</TableHead>
              <TableHead className="w-[150px]">تعداد موجود</TableHead>
              <TableHead className="w-[200px]">سطح موجودی</TableHead>
              <TableHead>وضعیت</TableHead>
              <TableHead><span className="sr-only">عملیات</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => {
              const stockStatus = getStockStatus(product.stock);
              return (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.productCode}</TableCell>
                  <TableCell className="font-mono text-center">{product.stock}</TableCell>
                  <TableCell>
                    <Progress value={stockStatus.progress} className="w-full h-2" />
                  </TableCell>
                  <TableCell>
                    <Badge variant={stockStatus.variant}>{stockStatus.text}</Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">عملیات</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href="/dashboard/pricing">
                            <Edit className="ml-2 h-4 w-4" />
                            ویرایش موجودی
                          </Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
