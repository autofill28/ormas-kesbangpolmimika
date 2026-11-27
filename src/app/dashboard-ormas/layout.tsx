'use client';

import React from 'react';
import { DashboardProvider } from '@/context/DashboardContext';
import OrmasSidebar from '@/components/dashboard/OrmasSidebar';
import OrmasHeader from '@/components/dashboard/OrmasHeader';
import DashboardPageTransition from '@/components/dashboard/DashboardPageTransition';

function OrmasDashboardLayoutContent({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen w-full bg-slate-100/80 dark:bg-slate-950 text-slate-800 dark:text-slate-200 flex font-sans antialiased overflow-hidden transition-colors duration-200">
      {/* Sidebar Ormas */}
      <OrmasSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        {/* Header Bar */}
        <OrmasHeader />

        {/* Scrollable Page Content Area */}
        <main className="flex-1 overflow-y-auto p-3.5 sm:p-5 w-full">
          <DashboardPageTransition>{children}</DashboardPageTransition>
        </main>
      </div>
    </div>
  );
}

export default function OrmasDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardProvider>
      <OrmasDashboardLayoutContent>{children}</OrmasDashboardLayoutContent>
    </DashboardProvider>
  );
}
