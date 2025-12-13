export type Product = {
  id: string;
  name: string;
  productCode: string;
  price: number | null;
  type: 'سیت' | 'گیت' | 'سرسیلندر' | 'شیم' | 'لاستیک سوپاپ' | 'متفرقه';
  category: string | null;
  carModel: string;
  stock: number;
  imageUrl: string;
  imageHint: string;
  innerDiameter?: string;
  outerDiameter?: string;
  height?: string;
};

export type Order = {
  id: string;
  customerName: string;
  date: string;
  total: number;
  status: 'در حال بررسی' | 'ارسال شده' | 'تحویل داده شده' | 'لغو شده';
  items: { productId: string; quantity: number; price: number }[];
};

export type StatCard = {
  title: string;
  value: string;
  icon: React.ReactNode;
  change: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
