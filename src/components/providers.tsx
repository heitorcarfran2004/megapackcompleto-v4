'use client';

import type { FC, ReactNode } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useUser } from '@/firebase';
import BottomNav from './BottomNav';

export const Providers: FC<{ children: ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const { user, isUserLoading } = useUser();

  const authRoutes = ['/login', '/registro', '/recuperar-senha'];
  const showNav = user && !isUserLoading && !authRoutes.includes(pathname);

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial="initialState"
          animate="animateState"
          exit="exitState"
          transition={{
            duration: 0.3,
          }}
          variants={{
            initialState: {
              opacity: 0,
            },
            animateState: {
              opacity: 1,
            },
            exitState: {
              opacity: 0,
            },
          }}
          className="h-full"
        >
          {children}
        </motion.div>
      </AnimatePresence>
      {showNav && <BottomNav />}
      <Toaster />
    </>
  );
};
