'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

function TransitionFrame({ children }: { children: React.ReactNode }) {
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimating(false), 320);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) {
          setIsAnimating(false);
        }
      }}
      className={`${isAnimating ? 'dashboard-page-enter ' : ''}w-full space-y-5`}
    >
      {children}
    </div>
  );
}

export default function DashboardPageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return <TransitionFrame key={pathname}>{children}</TransitionFrame>;
}
