'use client';

import { products } from '@/lib/data';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Check, Edit, Save, Trash2, X } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export default function PricingPage() {
  const [allProducts, setAllProducts] = useState<Product[]>(products);
  const [editingRow, setEditingRow] = useState<string | null>(null);
  const [editedPrice, setEditedPrice] = useState<number | null>(null);
  const { toast } = useToast();

  const handleEditClick = (product: Product) => {
    setEditingRow(product.id);
    setEditedPrice(product.price);
  };

  const handleCancelClick = () => {
    setEditingRow(null);
    setEditedPrice(null);
  };

  const handleSaveClick = (productId: string) => {
    if (editedPrice === null || isNaN(editedPrice) || editedPrice < 0) {
      toast({
        variant: 'destructive',
        title: 'خطا',
        description: 'لطفاً قیمت معتبری وارد کنید.',
      });
      return;
    }
    
    setAllProducts(prevProducts =>
      prevProducts.map(p => (p.id === productId ? { ...p, price: editedPrice } : p))
    );

    toast({
      title: 'موفقیت',
      description: 'قیمت محصول با موفقیت بروزرسانی شد.',
    });

    handleCancelClick();
  };

  const handleStockToggle = (productId: string, currentStock: number) => {
    setAllProducts(prevProducts =>
      prevProducts.map(p => {
        if (p.id === productId) {
          const newStock = p.stock > 0 ? 0 : currentStock > 0 ? currentStock : 100; // if was 0, set to original or 100
          
          toast({
            title: 'موفقیت',
            description: `وضعیت موجودی محصول "${p.name}" به ${newStock > 0 ? 'موجود' : 'ناموجود'} تغییر کرد.`,
          });
          
          return { ...p, stock: newStock };
        }
        return p;
      })
    );
  };
  

  return (
    <Card>
      <CardHeader>
        <CardTitle>مدیریت قیمت و موجودی</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>نام محصول</TableHead>
              <TableHead>کد محصول</TableHead>
              <TableHead className="w-[250px]">قیمت (تومان)</TableHead>
              <TableHead className="w-[150px]">موجودی</TableHead>
              <TableHead className="w-[120px]">عملیات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allProducts.map((product) => (
              <TableRow key={product.id} className={editingRow === product.id ? 'bg-muted/50' : ''}>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell>{product.productCode}</TableCell>
                <TableCell>
                  {editingRow === product.id ? (
                    <Input
                      type="number"
                      value={editedPrice ?? ''}
                      onChange={(e) => setEditedPrice(Number(e.target.value))}
                      className="h-8"
                    />
                  ) : (
                    product.price ? new Intl.NumberFormat('fa-IR').format(product.price) : 'نامشخص'
                  )}
                </TableCell>
                <TableCell>
                    <div className="flex items-center space-x-2 space-x-reverse">
                        <Switch
                            id={`stock-switch-${product.id}`}
                            checked={product.stock > 0}
                            onCheckedChange={() => handleStockToggle(product.id, product.stock)}
                            aria-label="Toggle stock status"
                        />
                        <Label htmlFor={`stock-switch-${product.id}`}>
                            {product.stock > 0 ? `موجود (${product.stock})` : 'ناموجود'}
                        </Label>
                    </div>
                </TableCell>
                <TableCell>
                  {editingRow === product.id ? (
                    <div className="flex items-center gap-2">
                      <Button size="icon" variant="ghost" onClick={() => handleSaveClick(product.id)} tooltip="ذخیره">
                        <Save className="h-4 w-4 text-green-500" />
                      </Button>
                      <Button size="icon" variant="ghost" onClick={handleCancelClick} tooltip="انصراف">
                        <X className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  ) : (
                    <Button size="icon" variant="ghost" onClick={() => handleEditClick(product)} tooltip="ویرایش قیمت">
                      <Edit className="h-4 w-4" />
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}