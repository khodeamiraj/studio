import { orders } from '@/lib/data';
import type { Order } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, FileText, Truck } from 'lucide-react';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

const getStatusVariant = (status: Order['status']) => {
  switch (status) {
    case 'تحویل داده شده': return 'default';
    case 'ارسال شده': return 'secondary';
    case 'در حال بررسی': return 'outline';
    case 'لغو شده': return 'destructive';
    default: return 'default';
  }
};

export default function OrdersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>مدیریت سفارشات</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>کد سفارش</TableHead>
              <TableHead>مشتری</TableHead>
              <TableHead className="hidden md:table-cell">تاریخ</TableHead>
              <TableHead>وضعیت</TableHead>
              <TableHead className="text-left">مبلغ کل</TableHead>
              <TableHead>
                <span className="sr-only">عملیات</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.customerName}</TableCell>
                <TableCell className="hidden md:table-cell">
                   {new Date(order.date).toLocaleDateString('fa-IR')}
                </TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
                </TableCell>
                <TableCell className="text-left">{new Intl.NumberFormat('fa-IR').format(order.total)} تومان</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>مشاهده جزئیات</DropdownMenuItem>
                      <DropdownMenuItem>
                        <Truck className="ml-2 h-4 w-4" />
                        تغییر وضعیت ارسال
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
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
      <CardFooter>
        <Pagination>
            <PaginationContent>
                <PaginationItem>
                <PaginationPrevious href="#" />
                </PaginationItem>
                <PaginationItem>
                <PaginationLink href="#">1</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                <PaginationLink href="#" isActive>
                    2
                </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                <PaginationLink href="#">3</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                <PaginationEllipsis />
                </PaginationItem>
                <PaginationItem>
                <PaginationNext href="#" />
                </PaginationItem>
            </PaginationContent>
        </Pagination>
      </CardFooter>
    </Card>
  );
}

function CardFooter({ children }: { children: React.ReactNode }) {
    return (
      <div className="flex items-center justify-center border-t p-4">
        {children}
      </div>
    );
}
