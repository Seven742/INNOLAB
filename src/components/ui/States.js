'use client';

import { Package, AlertCircle } from 'lucide-react';

export function Skeleton({ className = '' }) {
  return <div className={`skeleton rounded-md ${className}`} aria-hidden="true" />;
}

function SkeletonFeedCard() {
  return (
    <div className="bg-bg-surface border border-border-light rounded-xl p-5 sm:p-6 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)]">
      <div className="flex items-center gap-3.5 mb-5">
        <Skeleton className="w-10 h-10 rounded-full shrink-0" />
        <div className="space-y-2 flex-1">
          <Skeleton className="h-3 w-44 max-w-[65%] rounded-full" />
          <Skeleton className="h-2.5 w-24 rounded-full" />
        </div>
      </div>
      <div className="space-y-3">
        <Skeleton className="h-2.5 w-full rounded-full" />
        <Skeleton className="h-2.5 w-full rounded-full" />
        <Skeleton className="h-2.5 w-4/5 rounded-full" />
      </div>
    </div>
  );
}

function SkeletonTable({ rows = 6 }) {
  return (
    <div className="w-full">
      {/* Table Header Skeleton */}
      <div className="px-4 py-3 bg-black/[0.02] border-b border-border-light flex items-center gap-4">
        <Skeleton className="h-2.5 w-10 rounded-full shrink-0" />
        <Skeleton className="h-2.5 w-32 rounded-full" />
        <Skeleton className="h-2.5 w-24 rounded-full hidden sm:block" />
        <Skeleton className="h-2.5 w-20 rounded-full hidden md:block" />
        <Skeleton className="h-2.5 w-20 rounded-full hidden lg:block ml-auto" />
      </div>
      {/* Table Rows Skeleton */}
      <div className="divide-y divide-border-light">
        {Array.from({ length: rows }).map((_, idx) => (
          <div key={idx} className="px-4 py-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <Skeleton className="w-9 h-9 rounded-full shrink-0" />
              <div className="space-y-2 flex-1 max-w-xs">
                <Skeleton className="h-3 w-3/4 rounded-full" />
                <Skeleton className="h-2.5 w-1/2 rounded-full" />
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-5 flex-1">
              <Skeleton className="h-2.5 w-24 rounded-full" />
              <Skeleton className="h-6 w-20 rounded-md" />
              <Skeleton className="h-2.5 w-16 rounded-full hidden md:block" />
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Skeleton className="h-7 w-7 rounded-md" />
              <Skeleton className="h-7 w-7 rounded-md" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkeletonCards({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-bg-surface border border-border-light rounded-xl p-5 space-y-4 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)]"
        >
          <div className="flex items-center gap-3">
            <Skeleton className="w-9 h-9 rounded-full shrink-0" />
            <div className="space-y-2 flex-1">
              <Skeleton className="h-3 w-36 max-w-[75%] rounded-full" />
              <Skeleton className="h-2.5 w-20 rounded-full" />
            </div>
          </div>
          <div className="space-y-2.5">
            <Skeleton className="h-2.5 w-full rounded-full" />
            <Skeleton className="h-2.5 w-5/6 rounded-full" />
          </div>
          <div className="flex items-center gap-2 pt-1">
            <Skeleton className="h-7 w-20 rounded-md" />
            <Skeleton className="h-7 w-16 rounded-md" />
          </div>
        </div>
      ))}
    </div>
  );
}

function SkeletonOverview() {
  const chartHeights = ['28%', '45%', '20%', '85%', '35%', '60%'];

  return (
    <div className="space-y-5">
      {/* 1. Clean Header + Quick Action Buttons Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-2">
          <Skeleton className="h-6 w-36 rounded-md" />
          <Skeleton className="h-3 w-56 rounded-full" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-9 w-24 rounded-lg" />
          <Skeleton className="h-9 w-24 rounded-lg" />
          <Skeleton className="h-9 w-28 rounded-lg" />
        </div>
      </div>

      {/* 2. 6 KPI Cards Skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="bg-bg-surface rounded-xl p-4 border border-border">
            <div className="flex items-center justify-between mb-3">
              <Skeleton className="h-3 w-20 rounded-full" />
              <Skeleton className="w-4 h-4 rounded-sm shrink-0" />
            </div>
            <Skeleton className="h-7 w-12 rounded-md" />
          </div>
        ))}
      </div>

      {/* 3. Analytics Row: 7/5 Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 bg-bg-surface rounded-xl p-4 sm:p-5 border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-44 rounded-full" />
              <Skeleton className="h-2.5 w-36 rounded-full" />
            </div>
            <div className="flex items-center gap-3">
              <Skeleton className="h-3 w-14 rounded-full" />
              <Skeleton className="h-3 w-14 rounded-full" />
            </div>
          </div>
          <div className="h-[210px] flex flex-col justify-end pt-4 px-2">
            <div className="flex items-end justify-between gap-4 flex-1 pb-2 border-b border-border-light">
              {chartHeights.map((h, i) => (
                <div key={i} className="flex-1 flex items-end gap-1 h-full">
                  <div className="flex-1 rounded-t-sm skeleton" style={{ height: h }} />
                  <div className="flex-1 rounded-t-sm skeleton" style={{ height: '30%' }} />
                </div>
              ))}
            </div>
            <div className="flex justify-between gap-4 pt-2">
              {chartHeights.map((_, i) => (
                <Skeleton key={i} className="h-2.5 flex-1 rounded-full" />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-bg-surface rounded-xl p-4 sm:p-5 border border-border space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-36 rounded-full" />
              <Skeleton className="h-2.5 w-28 rounded-full" />
            </div>
            <Skeleton className="h-3 w-14 rounded-full" />
          </div>
          <div className="space-y-3.5 pt-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex justify-between">
                  <Skeleton className="h-3 w-28 rounded-full" />
                  <Skeleton className="h-3 w-14 rounded-full" />
                </div>
                <Skeleton className="h-1.5 w-full rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. 3-Column Operational Lists Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, colIdx) => (
          <div key={colIdx} className="bg-bg-surface rounded-xl border border-border overflow-hidden">
            <div className="px-4 py-3.5 border-b border-border flex items-center justify-between">
              <Skeleton className="h-4 w-32 rounded-full" />
              <Skeleton className="h-3 w-12 rounded-full" />
            </div>
            <div className="divide-y divide-border-light">
              {Array.from({ length: 4 }).map((_, rowIdx) => (
                <div key={rowIdx} className="px-4 py-3 flex items-center justify-between gap-3">
                  <div className="space-y-1.5 flex-1">
                    <Skeleton className="h-3 w-36 rounded-full" />
                    <Skeleton className="h-2.5 w-24 rounded-full" />
                  </div>
                  <Skeleton className="h-3.5 w-14 rounded-full shrink-0" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LoadingState({ message = 'Loading...', variant = 'default', rows = 6 }) {
  return (
    <div role="status" aria-label={message} className="w-full animate-fadeIn">
      <span className="sr-only">{message}</span>
      {variant === 'dashboard' ? (
        <SkeletonOverview />
      ) : variant === 'table' ? (
        <SkeletonTable rows={rows} />
      ) : variant === 'cards' ? (
        <SkeletonCards count={rows} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Left Column: Stacked Skeleton Cards */}
          <div className="lg:col-span-8 space-y-5">
            <SkeletonFeedCard />
            <SkeletonFeedCard />
          </div>

          {/* Right Sidebar Column: Line, Title & Tag/Widget Blocks */}
          <div className="lg:col-span-4 pt-1">
            <div className="h-px w-full bg-border mb-3" aria-hidden="true" />
            <Skeleton className="h-2.5 w-20 rounded-full mb-5" />
            <div className="flex flex-wrap gap-2.5">
              <Skeleton className="h-9 w-16 rounded-md" />
              <Skeleton className="h-9 w-24 rounded-md" />
              <Skeleton className="h-9 w-20 rounded-md" />
              <Skeleton className="h-9 w-20 rounded-md" />
              <Skeleton className="h-9 w-24 rounded-md" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function EmptyState({ icon: Icon = Package, title = 'No data found', message, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-text-secondary text-center px-4">
      <div className="w-11 h-11 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-border flex items-center justify-center mb-3">
        <Icon className="h-5 w-5 text-text-muted" />
      </div>
      <p className="text-xs font-semibold text-text-main mb-1">{title}</p>
      {message && <p className="text-xs text-text-muted max-w-sm mb-3.5 leading-relaxed">{message}</p>}
      {action}
    </div>
  );
}

export function ErrorState({ message = 'Something went wrong', onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-text-secondary text-center px-4">
      <div className="w-11 h-11 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mb-3">
        <AlertCircle className="h-5 w-5 text-rose-500 dark:text-rose-400" />
      </div>
      <p className="text-xs font-semibold text-text-main mb-1">Failed to load data</p>
      <p className="text-xs text-text-muted max-w-sm mb-3.5">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="text-xs font-medium text-primary dark:text-cyan-400 hover:underline transition-colors"
        >
          Try again
        </button>
      )}
    </div>
  );
}
