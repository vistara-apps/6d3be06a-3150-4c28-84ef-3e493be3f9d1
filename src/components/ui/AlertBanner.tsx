'use client';

import React from 'react';
import { X, AlertTriangle, Info, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AlertBannerProps } from '@/types';

const AlertBanner: React.FC<AlertBannerProps> = ({
  type,
  message,
  onClose,
  className
}) => {
  const baseClasses = 'flex items-center p-4 rounded-md border';
  
  const typeClasses = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    emergency: 'bg-red-50 border-red-200 text-red-800 animate-pulse-emergency'
  };

  const icons = {
    info: Info,
    warning: AlertTriangle,
    emergency: AlertCircle
  };

  const Icon = icons[type];

  return (
    <div className={cn(baseClasses, typeClasses[type], className)}>
      <Icon className="h-5 w-5 mr-3 flex-shrink-0" />
      <div className="flex-1 text-sm font-medium">
        {message}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-3 flex-shrink-0 hover:opacity-70 transition-opacity"
          aria-label="Close alert"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

export default AlertBanner;

