'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonGroupProps {
  variant?: 'horizontal' | 'vertical';
  children: React.ReactNode;
  className?: string;
}

const ButtonGroup: React.FC<ButtonGroupProps> = ({
  variant = 'horizontal',
  children,
  className
}) => {
  const baseClasses = 'flex';
  
  const variantClasses = {
    horizontal: 'flex-row space-x-2',
    vertical: 'flex-col space-y-2'
  };

  return (
    <div className={cn(baseClasses, variantClasses[variant], className)}>
      {children}
    </div>
  );
};

export default ButtonGroup;

