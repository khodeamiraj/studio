'use client';

import { generateProducts } from '@/lib/data';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Save, Edit, X } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export default function PricingPage() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [editingRow, setEditingRow] = useState<string | null>(null);
  const [editedPrice, setEditedPrice] = useState<number | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const clientProducts = generateProducts();
    setAllProducts(clientProducts);
  }, []);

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

  const handleStockToggle = (productId: string) => {
    let productName = '';
    let newStock = 0;
    let isNowAvailable = false;

    setAllProducts(prevProducts => {
        return prevProducts.map(p => {
            if (p.id === productId) {
                productName = p.name;
                const originalStockValue = p.stock === 0 ? 100 : p.stock;
                newStock = p.stock > 0 ? 0 : (originalStockValue || 100);
                isNowAvailable = newStock > 0;
                return { ...p, stock: newStock };
            }
            return p;
        });
    });

    if (productName) {
        toast({
            title: 'موفقیت',
            description: `وضعیت موجودی محصول "${productName}" به ${isNowAvailable ? 'موجود' : 'ناموجود'} تغییر کرد.`,
        });
    }
  };
  
  if (allProducts.length === 0) {
      return <div>در حال بارگذاری محصولات...</div>;
  }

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
              <TableHead className="w-[200px]">موجودی</TableHead>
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
                    <div className="flex items-center gap-2">
                        <Switch
                            id={`stock-switch-${product.id}`}
                            checked={product.stock > 0}
                            onCheckedChange={() => handleStockToggle(product.id)}
                            aria-label="Toggle stock status"
                        />
                        <Label htmlFor={`stock-switch-${product.id}`} className="cursor-pointer">
                            {product.stock > 0 ? `موجود (${product.stock})` : 'ناموجود'}
                        </Label>
                    </div>
                </TableCell>
                <TableCell>
                  {editingRow === product.id ? (
                    <div className="flex items-center gap-2">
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
