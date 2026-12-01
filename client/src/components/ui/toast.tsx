import type React from 'react';

export interface ToastProps {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  variant?: 'default' | 'destructive';
}

export type ToastActionElement = React.ReactElement;
