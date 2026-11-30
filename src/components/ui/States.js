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
  const sparkHeights = ['40%', '50%', '45%', '65%', '75%', '100%'];
  const chartHeights = ['22%', '14%', '16%', '85%', '20%', '42%'];

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* 1. Hero Banner Skeleton */}
      <div className="glass rounded-2xl border border-border p-5 sm:p-7 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <Skeleton className="h-6 w-44 rounded-full" />
              <Skeleton className="h-6 w-32 rounded-full" />
            </div>
            <Skeleton className="h-9 w-64 sm:w-80 rounded-lg" />
            <div className="space-y-2 pt-0.5">
              <Skeleton className="h-3 w-full max-w-xl rounded-full" />
              <Skeleton className="h-3 w-2/3 max-w-sm rounded-full" />
            </div>
            <div className="pt-2 flex items-center gap-4">
              <Skeleton className="h-3 w-24 rounded-full" />
              <Skeleton className="h-5 w-14 rounded-md" />
              <div className="flex items-end gap-1 h-5">
                {sparkHeights.map((h, i) => (
                  <div key={i} className="w-1.5 rounded-full skeleton" style={{ height: h }} />
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <Skeleton className="h-10 w-24 rounded-xl" />
            <Skeleton className="h-10 w-24 rounded-xl" />
            <Skeleton className="h-10 w-32 rounded-xl" />
          </div>
        </div>
      </div>

      {/* 2. 6 KPI Stat Cards Skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="glass rounded-2xl p-3.5 sm:p-4 border border-border">
            <div className="flex items-center justify-between mb-3">
              <Skeleton className="w-8.5 h-8.5 rounded-xl" />
              {idx >= 4 && <Skeleton className="w-4 h-3 rounded-full" />}
            </div>
            <Skeleton className="h-7 w-12 rounded-md mb-2" />
            <Skeleton className="h-3 w-24 max-w-full rounded-full" />
          </div>
        ))}
      </div>

      {/* 3. 3-Column Analytics Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Card A: Distribution of stocks (Semicircle Gauge) */}
        <div className="glass rounded-2xl p-4 sm:p-5 border border-border flex flex-col justify-between">
          <div className="flex items-start justify-between mb-4">
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-36 rounded-full" />
              <Skeleton className="h-2.5 w-44 rounded-full" />
            </div>
            <Skeleton className="w-7 h-7 rounded-lg shrink-0" />
          </div>
          <div className="py-4 flex flex-col items-center justify-center">
            <div className="relative w-44 h-22 overflow-hidden flex items-end justify-center">
              <div className="w-44 h-44 rounded-full border-[22px] border-slate-200/70 skeleton-arc" />
            </div>
            <Skeleton className="h-7 w-14 rounded-md -mt-4 mb-1.5" />
            <Skeleton className="h-2.5 w-16 rounded-full" />
          </div>
          <div className="pt-3 border-t border-border space-y-2.5 mt-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Skeleton className="w-2 h-2 rounded-full" />
                  <Skeleton className="h-2.5 w-24 rounded-full" />
                </div>
                <Skeleton className="h-2.5 w-12 rounded-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Card B: Monthly stock activity (Bar Chart) */}
        <div className="glass rounded-2xl p-4 sm:p-5 border border-border flex flex-col justify-between">
          <div className="flex items-start justify-between mb-4">
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-36 rounded-full" />
              <Skeleton className="h-2.5 w-24 rounded-full" />
            </div>
            <Skeleton className="w-7 h-7 rounded-lg shrink-0" />
          </div>
          <div className="h-[170px] w-full flex flex-col justify-end pt-4 px-2">
            <div className="flex items-end justify-between gap-3 flex-1 pb-2 border-b border-border-light">
              {chartHeights.map((h, i) => (
                <div key={i} className="flex-1 flex items-end h-full">
                  <div className="w-full rounded-t-md skeleton" style={{ height: h }} />
                </div>
              ))}
            </div>
            <div className="flex justify-between gap-3 pt-2">
              {chartHeights.map((_, i) => (
                <Skeleton key={i} className="h-2 flex-1 rounded-full" />
              ))}
            </div>
          </div>
          <div className="mt-4 p-3 rounded-xl bg-black/[0.02] border border-border-light flex items-start gap-2.5">
            <Skeleton className="w-4 h-4 rounded-full shrink-0 mt-0.5" />
            <div className="space-y-1.5 flex-1">
              <Skeleton className="h-2.5 w-full rounded-full" />
              <Skeleton className="h-2.5 w-3/4 rounded-full" />
            </div>
          </div>
        </div>

        {/* Card C: Incoming stock & logistics */}
        <div className="glass rounded-2xl p-4 sm:p-5 border border-border flex flex-col justify-between md:col-span-2 lg:col-span-1">
          <div className="flex items-start justify-between mb-4">
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-40 rounded-full" />
              <Skeleton className="h-2.5 w-36 rounded-full" />
            </div>
            <Skeleton className="w-7 h-7 rounded-lg shrink-0" />
          </div>
          <div className="space-y-2.5 my-auto py-1">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-black/[0.02] border border-border-light flex items-center justify-between gap-3"
              >
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-2.5 w-24 rounded-full" />
                  <Skeleton className="h-5 w-20 rounded-md" />
                </div>
                <Skeleton className="h-6 w-14 rounded-md shrink-0" />
              </div>
            ))}
          </div>
        </div>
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
