'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: React.ReactNode;
  className?: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

const AppShell: React.FC<AppShellProps> = ({
  children,
  className,
  header,
  footer
}) => {
  return (
    <div className={cn('min-h-screen bg-background flex flex-col', className)}>
      {header && (
        <header className="bg-surface border-b border-gray-200 shadow-sm">
          {header}
        </header>
      )}
      
      <main className="flex-1 w-full max-w-md mx-auto px-4 py-6">
        {children}
      </main>
      
      {footer && (
        <footer className="bg-surface border-t border-gray-200 mt-auto">
          {footer}
        </footer>
      )}
    </div>
  );
};

export default AppShell;

