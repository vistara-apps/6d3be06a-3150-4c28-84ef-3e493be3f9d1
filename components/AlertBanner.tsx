'use client';

import { ReactNode } from 'react';
import { AlertTriangle, Info, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AlertBannerProps {
  children: ReactNode;
  variant?: 'info' | 'warning' | 'emergency';
  className?: string;
}

export function AlertBanner({ 
  children, 
  variant = 'info',
  className = ''
}: AlertBannerProps) {
  const icons = {
    info: Info,
    warning: AlertTriangle,
    emergency: AlertCircle
  };
  
  const variantClasses = {
    info: 'bg-blue-500 bg-opacity-20 border-blue-400',
    warning: 'bg-yellow-500 bg-opacity-20 border-yellow-400',
    emergency: 'bg-red-500 bg-opacity-20 border-red-400'
  };

  const Icon = icons[variant];

  return (
    <div className={cn(
      'flex items-start space-x-3 p-4 rounded-lg border backdrop-blur-sm',
      variantClasses[variant],
      className
    )}>
      <Icon className="h-5 w-5 mt-0.5 flex-shrink-0" />
      <div className="flex-1">{children}</div>
    </div>
  );
}
