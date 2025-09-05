'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ButtonGroupProps {
  children: ReactNode;
  variant?: 'horizontal' | 'vertical';
  className?: string;
}

export function ButtonGroup({ 
  children, 
  variant = 'horizontal',
  className = ''
}: ButtonGroupProps) {
  const variantClasses = {
    horizontal: 'flex flex-wrap gap-3',
    vertical: 'flex flex-col gap-3'
  };

  return (
    <div className={cn(variantClasses[variant], className)}>
      {children}
    </div>
  );
}
