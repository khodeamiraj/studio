import Link from 'next/link';
import {
  Home,
  Package,
  ShoppingCart,
  Users,
  LineChart,
  Settings,
  Wrench,
  DollarSign,
  Flame,
} from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Logo } from '@/components/shared/logo';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar side="right" variant="inset" collapsible="icon">
          <SidebarHeader>
            <div className="flex items-center justify-between">
                <Logo />
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="داشبورد">
                  <Link href="/dashboard">
                    <Home />
                    <span>داشبورد</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="محصولات">
                  <Link href="/dashboard/products">
                    <Package />
                    <span>محصولات</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="سفارشات">
                  <Link href="/dashboard/orders">
                    <ShoppingCart />
                    <span>سفارشات</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
               <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="موجودی انبار">
                  <Link href="/dashboard/inventory">
                    <Wrench />
                    <span>موجودی انبار</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="گزارشات">
                  <Link href="/dashboard/reports">
                    <LineChart />
                    <span>گزارشات</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="مدیریت قیمت">
                  <Link href="/dashboard/pricing">
                    <DollarSign />
                    <span>مدیریت قیمت</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="جشنواره">
                  <Link href="/dashboard/festival">
                    <Flame />
                    <span>جشنواره</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
             <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="تنظیمات">
                  <Link href="#">
                    <Settings />
                    <span>تنظیمات</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="کاربر">
                  <Avatar className="size-8">
                    <AvatarImage src="https://picsum.photos/seed/user/40/40" alt="ادمین" />
                    <AvatarFallback>A</AvatarFallback>
                  </Avatar>
                  <span>مدیر سیستم</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className="bg-background flex-1">
          <header className="flex items-center justify-between p-4 border-b">
            <SidebarTrigger />
            <h1 className="text-xl font-bold font-headline">پنل مدیریت</h1>
            <Button asChild>
                <Link href="/">بازگشت به سایت</Link>
            </Button>
          </header>
          <main className="p-4 sm:p-6 lg:p-8">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
