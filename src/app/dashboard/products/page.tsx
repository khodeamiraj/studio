'use client';

import { generateProducts } from '@/lib/data';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, PlusCircle, Edit, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { EditPriceDialog } from '@/components/dashboard/edit-price-dialog';

export default function ProductsPage() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    setAllProducts(generateProducts());
  }, []);

  const handlePriceUpdate = (productId: string, newPrice: number) => {
    setAllProducts(prevProducts =>
      prevProducts.map(p =>
        p.id === productId ? { ...p, price: newPrice } : p
      )
    );
    setEditingProduct(null);
  };
  
  if (allProducts.length === 0) {
    return <div>در حال بارگذاری محصولات...</div>
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>مدیریت محصولات</CardTitle>
          <Button>
            <PlusCircle className="ml-2 h-4 w-4" />
            افزودن محصول جدید
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">
                  <span className="sr-only">تصویر</span>
                </TableHead>
                <TableHead>نام محصول</TableHead>
                <TableHead>کد</TableHead>
                <TableHead>وضعیت انبار</TableHead>
                <TableHead className="hidden md:table-cell">قیمت</TableHead>
                <TableHead>
                  <span className="sr-only">عملیات</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="hidden sm:table-cell">
                    <Image
                      alt={product.name}
                      className="aspect-square rounded-md object-cover"
                      height="64"
                      src={product.imageUrl}
                      width="64"
                      data-ai-hint={product.imageHint}
                    />
                  </TableCell>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.productCode}</TableCell>
                  <TableCell>
                    <Badge variant={product.stock > 10 ? 'default' : product.stock > 0 ? 'secondary': 'destructive'}>
                      {product.stock > 10 ? 'موجود' : product.stock > 0 ? 'رو به اتمام': 'ناموجود'} ({product.stock})
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {product.price ? `${new Intl.NumberFormat('fa-IR').format(product.price)} تومان` : 'قیمت روز'}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>ویرایش محصول</DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => setEditingProduct(product)}>
                           <Edit className="ml-2 h-4 w-4" />
                           ویرایش قیمت
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive focus:text-destructive">
                          <Trash2 className="ml-2 h-4 w-4" />
                          حذف
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      {editingProduct && (
        <EditPriceDialog
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={handlePriceUpdate}
        />
      )}
    </>
  );
}
