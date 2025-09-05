'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { CardProps } from '@/types';

const Card: React.FC<CardProps> = ({
  variant = 'default',
  children,
  className,
  onClick,
  ...props
}) => {
  const baseClasses = 'bg-surface rounded-lg shadow-card border border-gray-200 overflow-hidden';
  
  const variantClasses = {
    default: 'p-lg',
    interactive: 'p-lg cursor-pointer hover:shadow-modal transition-shadow duration-200 hover:border-primary/30'
  };

  const Component = onClick ? 'button' : 'div';

  return (
    <Component
      className={cn(
        baseClasses,
        variantClasses[variant],
        onClick && 'focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2',
        className
      )}
      onClick={onClick}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Card;

