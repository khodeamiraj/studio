import { DollarSign, Package, ShoppingCart, Users, MoreVertical, ArrowUp, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { orders } from '@/lib/data';
import type { Order, StatCard } from '@/lib/types';
import { RevenueChart } from '@/components/shared/revenue-chart';


const stats: StatCard[] = [
  { title: 'درآمد کل', value: '۱۲۰,۴۵۰,۰۰۰ تومان', icon: <DollarSign className="h-4 w-4 text-muted-foreground" />, change: '+۲۰.۱٪ از ماه قبل' },
  { title: 'تعداد سفارشات', value: '+۱۲۵', icon: <ShoppingCart className="h-4 w-4 text-muted-foreground" />, change: '+۱۸.۲٪ از ماه قبل' },
  { title: 'تنوع محصول', value: '۱۲۱', icon: <Package className="h-4 w-4 text-muted-foreground" />, change: '۲ محصول جدید' },
  { title: 'مشتریان', value: '۳۲', icon: <Users className="h-4 w-4 text-muted-foreground" />, change: '+۵ نفر در این ماه' },
];

const getStatusVariant = (status: Order['status']) => {
  switch (status) {
    case 'تحویل داده شده': return 'default';
    case 'ارسال شده': return 'secondary';
    case 'در حال بررسی': return 'outline';
    case 'لغو شده': return 'destructive';
    default: return 'default';
  }
};

export default function DashboardPage() {
  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <ArrowUp className="h-3 w-3 text-green-500 mr-1" />
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>نمودار درآمد ۶ ماه گذشته</CardTitle>
          </CardHeader>
          <CardContent>
            <RevenueChart />
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>آخرین سفارشات</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>مشتری</TableHead>
                  <TableHead>مبلغ کل</TableHead>
                  <TableHead>وضعیت</TableHead>
                  <TableHead><span className="sr-only">عملیات</span></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.customerName}</TableCell>
                    <TableCell>{new Intl.NumberFormat('fa-IR').format(order.total)} تومان</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreVertical className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>مشاهده جزئیات</DropdownMenuItem>
                          <DropdownMenuItem>
                            <FileText className="ml-2 h-4 w-4" />
                            دریافت فاکتور PDF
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
      </div>
    </div>
  );
}
