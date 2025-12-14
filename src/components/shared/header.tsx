'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu, ShoppingCart, User } from 'lucide-react';
import { Logo } from './logo';
import useCartStore from '@/hooks/use-cart-store';
import { useEffect, useState } from 'react';

const navLinks = [
  { href: '/', label: 'خانه' },
  { href: '/products', label: 'محصولات' },
  { href: '/dashboard', label: 'پنل مدیریت' },
];

export default function Header() {
  const { getTotalItems } = useCartStore();
  const [totalItems, setTotalItems] = useState(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // This useEffect ensures that we get the cart count on the client-side
  // to avoid hydration mismatch errors.
  useEffect(() => {
    if (isClient) {
        setTotalItems(getTotalItems());
        const unsubscribe = useCartStore.subscribe(
          (state) => setTotalItems(state.getTotalItems())
        );
        return () => unsubscribe();
    }
  }, [isClient, getTotalItems]);

  return (
    <header className="bg-primary shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Logo />
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-reverse space-x-4">
            {navLinks.map((link) => (
              <Button key={link.href} asChild variant="link" className="text-primary-foreground/80 hover:text-primary-foreground text-base">
                <Link href={link.href}>{link.label}</Link>
              </Button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
             <Button asChild variant="ghost" size="icon" className="relative text-primary-foreground/80 hover:text-primary-foreground">
              <Link href="/cart">
                <ShoppingCart className="h-5 w-5" />
                {isClient && totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-bold">
                    {totalItems}
                  </span>
                )}
                <span className="sr-only">سبد خرید</span>
              </Link>
            </Button>
            <Button variant="ghost" size="icon" className="text-primary-foreground/80 hover:text-primary-foreground">
              <User className="h-5 w-5" />
              <span className="sr-only">پروفایل کاربر</span>
            </Button>
            <div className="md:hidden">
              {isClient && (
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-primary-foreground/80 hover:text-primary-foreground">
                      <Menu className="h-6 w-6" />
                      <span className="sr-only">باز کردن منو</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="bg-primary text-primary-foreground">
                     <SheetHeader>
                      <SheetTitle className="sr-only">Menu</SheetTitle>
                    </SheetHeader>
                    <div className="flex flex-col space-y-4 pt-10">
                      {navLinks.map((link) => (
                        <Link key={link.href} href={link.href} className="text-lg hover:underline">
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </SheetContent>
                </Sheet>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
