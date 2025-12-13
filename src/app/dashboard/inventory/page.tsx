'use client';

import { generateProducts } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Edit, Save, X, Link as LinkIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Product } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editingRow, setEditingRow] = useState<string | null>(null);
  const [editedStock, setEditedStock] = useState<number | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    setProducts(generateProducts());
  }, []);

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { text: 'ناموجود', variant: 'destructive' as const, progress: 0 };
    if (stock <= 20) return { text: 'رو به اتمام', variant: 'secondary' as const, progress: (stock / 200) * 100 };
    return { text: 'موجود', variant: 'default' as const, progress: Math.min((stock / 200) * 100, 100) };
  };
  
  const handleEditClick = (product: Product) => {
    setEditingRow(product.id);
    setEditedStock(product.stock);
  };

  const handleCancelClick = () => {
    setEditingRow(null);
    setEditedStock(null);
  };

  const handleSaveClick = (productId: string) => {
    if (editedStock === null || isNaN(editedStock) || editedStock < 0) {
      toast({
        variant: 'destructive',
        title: 'خطا',
        description: 'لطفاً مقدار موجودی معتبری وارد کنید.',
      });
      return;
    }
    
    let productName = '';
    setProducts(prevProducts =>
      prevProducts.map(p => {
        if (p.id === productId) {
          productName = p.name;
          return { ...p, stock: editedStock };
        }
        return p;
      })
    );
    
    toast({
      title: 'موفقیت',
      description: `موجودی محصول "${productName}" با موفقیت بروزرسانی شد.`,
    });

    handleCancelClick();
  };

  if (products.length === 0) {
    return <div>در حال بارگذاری موجودی...</div>
  }

  return (
    <Card>
      <CardHeader className="flex flex-row justify-between items-center">
        <CardTitle>مدیریت موجودی انبار</CardTitle>
         <Button asChild variant="outline">
          <Link href="/dashboard/pricing">
            <LinkIcon className="ml-2 h-4 w-4" />
            ویرایش قیمت‌ها
          </Link>
        </Button>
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
              <TableHead className="w-[120px] text-left">عملیات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => {
              const stockStatus = getStockStatus(product.stock);
              const isEditing = editingRow === product.id;
              return (
                <TableRow key={product.id} className={isEditing ? 'bg-muted/50' : ''}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.productCode}</TableCell>
                  <TableCell className="font-mono text-center">
                    {isEditing ? (
                      <Input
                        type="number"
                        value={editedStock ?? ''}
                        onChange={(e) => setEditedStock(Number(e.target.value))}
                        className="h-8 w-24 mx-auto"
                      />
                    ) : (
                      product.stock
                    )}
                  </TableCell>
                  <TableCell>
                    <Progress value={getStockStatus(isEditing && editedStock !== null ? editedStock : product.stock).progress} className="w-full h-2" />
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStockStatus(isEditing && editedStock !== null ? editedStock : product.stock).variant}>
                      {getStockStatus(isEditing && editedStock !== null ? editedStock : product.stock).text}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-left">
                     {isEditing ? (
                        <div className="flex items-center justify-end gap-2">
                          <Button size="icon" variant="ghost" onClick={() => handleSaveClick(product.id)}>
                            <Save className="h-4 w-4 text-green-500" />
                          </Button>
                          <Button size="icon" variant="ghost" onClick={handleCancelClick}>
                            <X className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      ) : (
                        <Button size="icon" variant="ghost" onClick={() => handleEditClick(product)}>
                          <Edit className="h-4 w-4" />
                          <span className="sr-only">ویرایش موجودی</span>
                        </Button>
                      )}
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
