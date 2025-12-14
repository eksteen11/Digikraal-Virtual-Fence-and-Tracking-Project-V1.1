'use client';

import { Suspense, ReactNode } from 'react';
import { LoadingOverlay, LoadingCard } from './loading';

interface SuspenseBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  showSkeleton?: boolean;
  skeletonCount?: number;
}

export function SuspenseBoundary({ 
  children, 
  fallback,
  showSkeleton = false,
  skeletonCount = 3,
}: SuspenseBoundaryProps) {
  if (fallback) {
    return <Suspense fallback={fallback}>{children}</Suspense>;
  }

  if (showSkeleton) {
    return (
      <Suspense fallback={<LoadingCard count={skeletonCount} />}>
        {children}
      </Suspense>
    );
  }

  return (
    <Suspense fallback={<LoadingOverlay message="Loading..." />}>
      {children}
    </Suspense>
  );
}


