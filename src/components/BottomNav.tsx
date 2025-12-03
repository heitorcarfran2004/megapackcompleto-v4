'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ShoppingBag, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', icon: Home, text: 'Início' },
  { href: '/adquira', icon: ShoppingBag, text: 'Adquira Também' },
  { href: '/perfil', icon: User, text: 'Perfil' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 h-20 border-t border-border bg-[#141414] md:flex md:justify-center">
      <div className="flex h-full w-full justify-around md:max-w-[500px]">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link href={item.href} key={item.href} passHref>
              <div
                className={cn(
                  'flex h-full flex-col items-center justify-center gap-1 px-4 transition-colors',
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-white'
                )}
              >
                <item.icon className="h-6 w-6" />
                <span className="text-xs font-bold">{item.text}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
