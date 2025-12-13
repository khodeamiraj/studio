'use client';

import { useState } from 'react';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

interface EditPriceDialogProps {
  product: Product;
  onClose: () => void;
  onSave: (productId: string, newPrice: number) => void;
}

export function EditPriceDialog({ product, onClose, onSave }: EditPriceDialogProps) {
  const [newPrice, setNewPrice] = useState(product.price ? String(product.price) : '');
  const { toast } = useToast();

  const handleSave = () => {
    const priceValue = parseInt(newPrice, 10);
    if (isNaN(priceValue) || priceValue < 0) {
      toast({
        variant: 'destructive',
        title: 'خطا در ثبت قیمت',
        description: 'لطفا یک قیمت معتبر وارد کنید.',
      });
      return;
    }
    onSave(product.id, priceValue);
    toast({
        title: 'قیمت با موفقیت بروزرسانی شد',
        description: `قیمت جدید برای ${product.name} ثبت شد.`,
    })
  };

  return (
    <Dialog open={true} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>ویرایش قیمت محصول</DialogTitle>
          <DialogDescription>
            قیمت جدید را برای محصول «{product.name}» وارد کنید.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="price" className="text-right col-span-1">
              قیمت (تومان)
            </Label>
            <Input
              id="price"
              type="number"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              className="col-span-3"
              placeholder="قیمت جدید را وارد کنید"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            انصراف
          </Button>
          <Button onClick={handleSave}>ذخیره تغییرات</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
