'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Package,
  FolderTree,
  AlertTriangle,
  ArrowDownToLine,
  ArrowUpFromLine,
  RefreshCw,
  Clock,
  Plus,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { LoadingState, ErrorState, EmptyState } from '@/components/ui/States';
import { useLanguage } from '@/lib/LanguageContext';

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-bg-surface border border-border rounded-lg px-3 py-2 shadow-md text-xs">
        <p className="font-semibold text-text-main mb-1">{label}</p>
        {payload.map((entry, i) => (
          <div key={i} className="flex items-center justify-between gap-4 text-text-secondary">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
              {entry.name}
            </span>
            <span className="font-semibold text-text-main tabular-nums">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
}

export default function DashboardPage() {
  const { t, lang } = useLanguage();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch('/api/dashboard', { cache: 'no-store' });
      if (!res.ok) throw new Error('Failed to fetch dashboard data');
      const json = await res.json();
      setData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch('/api/dashboard', { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch dashboard data');
        return res.json();
      })
      .then((json) => {
        if (active) {
          setData(json);
          setError(null);
        }
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <LoadingState variant="dashboard" message={t('loading')} />;
  if (error) return <ErrorState message={error} onRetry={fetchDashboard} />;
  if (!data) return null;

  const {
    stats,
    categoryBreakdown = [],
    stockMovement = [],
    recentActivities = [],
    lowStockItems = [],
    recentItems = [],
  } = data;

  const formatNumber = (num) => {
    const n = Number(num) || 0;
    if (n >= 10000) return (n / 1000).toFixed(1) + 'k';
    return n.toLocaleString();
  };

  const totalQuantitySum = categoryBreakdown.reduce(
    (acc, c) => acc + (parseInt(c.total_quantity, 10) || 0),
    0
  );

  const statCards = [
    {
      label: t('totalItems'),
      value: stats.totalItems,
      icon: Package,
      href: '/dashboard/inventory',
      sublabel: stats.outOfStockItems > 0
        ? `${stats.outOfStockItems} ${t('out_of_stock')}`
        : null,
      sublabelTone: 'text-rose-600',
    },
    {
      label: t('totalCategories'),
      value: stats.totalCategories,
      icon: FolderTree,
      href: '/dashboard/categories',
    },
    {
      label: t('lowStockItems'),
      value: stats.lowStockItems,
      icon: AlertTriangle,
      href: '/dashboard/inventory?status=low_stock',
      highlight: stats.lowStockItems > 0 ? 'warning' : null,
    },
    {
      label: t('borrowedEquipment'),
      value: stats.borrowedEquipment,
      icon: RefreshCw,
      href: '/dashboard/borrow',
      sublabel: stats.overdueEquipment > 0 ? `${stats.overdueEquipment} ${t('overdue')}` : null,
      sublabelTone: 'text-rose-600',
    },
    {
      label: t('stockInMonth'),
      value: stats.stockInMonth,
      icon: ArrowDownToLine,
      href: '/dashboard/stock-in',
    },
    {
      label: t('stockOutMonth'),
      value: stats.stockOutMonth,
      icon: ArrowUpFromLine,
      href: '/dashboard/stock-out',
    },
  ];

  const getActivityIcon = (action) => {
    switch (action) {
      case 'created':
        return <Plus className="h-3.5 w-3.5 text-text-secondary" />;
      case 'stock_in':
        return <ArrowDownToLine className="h-3.5 w-3.5 text-primary" />;
      case 'stock_out':
        return <ArrowUpFromLine className="h-3.5 w-3.5 text-text-secondary" />;
      case 'borrowed':
        return <RefreshCw className="h-3.5 w-3.5 text-text-secondary" />;
      default:
        return <Clock className="h-3.5 w-3.5 text-text-muted" />;
    }
  };

  const getStatusIndicator = (status) => {
    switch (status) {
      case 'in_stock':
        return { dot: 'bg-emerald-500', text: 'text-text-secondary' };
      case 'low_stock':
        return { dot: 'bg-amber-500', text: 'text-amber-700' };
      case 'out_of_stock':
        return { dot: 'bg-rose-500', text: 'text-rose-600' };
      default:
        return { dot: 'bg-slate-400', text: 'text-text-muted' };
    }
  };

  const topCategories = categoryBreakdown
    .filter((c) => c.total_quantity > 0 || c.item_count > 0)
    .slice(0, 6);

  return (
    <div className="space-y-5">
      {/* 1. Clean Top Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-text-main tracking-tight">
            {t('overview')}
          </h2>
          <p className="text-xs text-text-muted mt-0.5">
            {lang === 'kh'
              ? 'សង្ខេបទិន្នន័យសារពើភ័ណ្ឌ និងចលនាស្តុក InnoLab កំពង់ធំ'
              : 'InnoLab Kampong Thom · Inventory & stock summary'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/dashboard/stock-in"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-primary text-white hover:bg-primary-dark transition-colors shadow-2xs"
          >
            <ArrowDownToLine className="h-3.5 w-3.5" />
            {t('stockIn')}
          </Link>
          <Link
            href="/dashboard/stock-out"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-bg-surface text-text-main border border-border hover:border-border-hover hover:bg-black/[0.02] transition-colors"
          >
            <ArrowUpFromLine className="h-3.5 w-3.5 text-text-secondary" />
            {t('stockOut')}
          </Link>
          <Link
            href="/dashboard/borrow"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-bg-surface text-text-main border border-border hover:border-border-hover hover:bg-black/[0.02] transition-colors"
          >
            <RefreshCw className="h-3.5 w-3.5 text-text-secondary" />
            {t('borrowReturn')}
          </Link>
        </div>
      </div>

      {/* SME Expiration Notice (shown only when needed) */}
      {(stats.expiredSme > 0 || stats.expiringSoonSme > 0) && (
        <div className="bg-bg-surface rounded-xl px-4 py-3 border border-amber-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
            <div className="text-xs">
              <span className="font-semibold text-text-main">
                {lang === 'kh' ? 'ការជូនដំណឹងអំពីសុពលភាពផលិតផល SME' : 'SME Product Expiration Notice'}
              </span>
              <span className="text-text-secondary ml-2">
                {stats.expiredSme > 0 && `${stats.expiredSme} ${t('expired')}`}
                {stats.expiredSme > 0 && stats.expiringSoonSme > 0 && ' · '}
                {stats.expiringSoonSme > 0 && `${stats.expiringSoonSme} ${t('expiringSoon')}`}
              </span>
            </div>
          </div>
          <Link
            href="/dashboard/sme-products"
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline shrink-0"
          >
            {t('viewExpiringProducts')}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      {/* 2. Clickable KPI Cards (Clean White Surface, Neutral Icons) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {statCards.map((card) => {
          const Icon = card.icon;
          const isWarn = card.highlight === 'warning';
          return (
            <Link
              key={card.label}
              href={card.href}
              className="bg-bg-surface rounded-xl p-4 border border-border hover:border-border-hover transition-colors flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-medium text-text-secondary truncate" title={card.label}>
                  {card.label}
                </span>
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isWarn ? 'text-amber-600' : 'text-text-muted group-hover:text-text-secondary'
                  } transition-colors`}
                />
              </div>
              <div>
                <p
                  className={`text-2xl font-bold tracking-tight leading-none tabular-nums ${
                    isWarn ? 'text-amber-700' : 'text-text-main'
                  }`}
                >
                  {formatNumber(card.value)}
                </p>
                {card.sublabel && (
                  <p className={`text-[11px] font-medium mt-1.5 ${card.sublabelTone || 'text-text-muted'}`}>
                    {card.sublabel}
                  </p>
                )}
              </div>
            </Link>
          );
        })}
      </div>

      {/* 3. Analytics Row: Stock Movement + Stock by Category */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Monthly Stock Movement */}
        <div className="lg:col-span-7 bg-bg-surface rounded-xl p-4 sm:p-5 border border-border flex flex-col justify-between">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-sm font-semibold text-text-main">
                {lang === 'kh' ? 'ចលនាស្តុក ៦ ខែចុងក្រោយ' : 'Stock Movement (6 Months)'}
              </h3>
              <p className="text-[11px] text-text-muted mt-0.5">
                {lang === 'kh' ? 'ប្រៀបធៀបទំនិញចូល និងទំនិញចេញប្រចាំខែ' : 'Monthly incoming vs outgoing units'}
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-text-secondary">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-primary" />
                {t('stockIn')}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-slate-300" />
                {t('stockOut')}
              </span>
            </div>
          </div>

          <div className="h-[210px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stockMovement} margin={{ top: 6, right: 6, left: -24, bottom: 0 }} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 23, 42, 0.06)" vertical={false} />
                <XAxis
                  dataKey="month_name"
                  tick={{ fontSize: 11, fill: '#64748B' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#94A3B8' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(15, 23, 42, 0.03)' }} />
                <Bar dataKey="stock_in" name={t('stockIn')} fill="#008290" radius={[4, 4, 0, 0]} maxBarSize={24} />
                <Bar dataKey="stock_out" name={t('stockOut')} fill="#CBD5E1" radius={[4, 4, 0, 0]} maxBarSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stock by Category */}
        <div className="lg:col-span-5 bg-bg-surface rounded-xl p-4 sm:p-5 border border-border flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-sm font-semibold text-text-main">
                {lang === 'kh' ? 'ស្តុកតាមប្រភេទទំនិញ' : 'Stock by Category'}
              </h3>
              <p className="text-[11px] text-text-muted mt-0.5">
                {totalQuantitySum.toLocaleString()} {lang === 'kh' ? 'ឯកតាសរុប' : 'total units across categories'}
              </p>
            </div>
            <Link
              href="/dashboard/categories"
              className="text-xs font-medium text-primary hover:underline flex items-center gap-1"
            >
              {t('viewAll')} <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          {topCategories.length > 0 ? (
            <div className="space-y-3 my-auto">
              {topCategories.map((cat, idx) => {
                const pct = totalQuantitySum > 0
                  ? Math.round((cat.total_quantity / totalQuantitySum) * 100)
                  : 0;
                return (
                  <div key={cat.name || idx} className="space-y-1">
                    <div className="flex items-center justify-between text-xs gap-2">
                      <span className="text-text-main font-medium truncate">{cat.name}</span>
                      <span className="text-text-secondary tabular-nums shrink-0">
                        <span className="font-semibold text-text-main">{cat.total_quantity.toLocaleString()}</span>
                        <span className="text-[11px] text-text-muted ml-1.5">({pct}%)</span>
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${idx === 0 ? 'bg-primary' : 'bg-slate-400'}`}
                        style={{ width: `${Math.max(pct, cat.total_quantity > 0 ? 4 : 0)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <EmptyState title={t('noData')} message={t('addItemsToSee')} />
          )}
        </div>
      </div>

      {/* 4. Operational Lists: Low Stock Alerts, Recently Added, Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Low Stock Alerts */}
        <div className="bg-bg-surface rounded-xl border border-border overflow-hidden flex flex-col">
          <div className="px-4 py-3.5 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-text-main">{t('lowStockAlerts')}</h3>
              {lowStockItems.length > 0 && (
                <span className="px-1.5 py-0.5 rounded-md text-[10px] font-semibold bg-amber-500/12 text-amber-700">
                  {lowStockItems.length}
                </span>
              )}
            </div>
            {lowStockItems.length > 0 && (
              <Link
                href="/dashboard/inventory?status=low_stock"
                className="text-xs font-medium text-primary hover:underline flex items-center gap-1"
              >
                {t('viewAll')} <ArrowRight className="h-3 w-3" />
              </Link>
            )}
          </div>

          {lowStockItems.length > 0 ? (
            <div className="divide-y divide-border-light flex-1">
              {lowStockItems.slice(0, 6).map((item) => {
                const isOut = item.quantity === 0;
                return (
                  <Link
                    key={item.id}
                    href={`/dashboard/inventory?status=${isOut ? 'out_of_stock' : 'low_stock'}`}
                    className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-black/[0.02] transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-text-main truncate">{item.name}</p>
                      <p className="text-[11px] text-text-muted truncate mt-0.5">
                        {item.category_name || item.item_code}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className={`text-xs font-bold tabular-nums ${isOut ? 'text-rose-600' : 'text-amber-700'}`}>
                        {item.quantity} <span className="font-normal text-text-muted">/ {item.min_stock_level} {item.unit}</span>
                      </p>
                      <p className={`text-[10px] mt-0.5 ${isOut ? 'text-rose-600 font-medium' : 'text-text-muted'}`}>
                        {isOut ? t('out_of_stock') : t('low_stock')}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="p-6 text-center my-auto space-y-1.5">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 mx-auto" />
              <p className="text-xs font-semibold text-text-main">{t('allStockedUp')}</p>
              <p className="text-[11px] text-text-muted">{t('noLowStock')}</p>
            </div>
          )}
        </div>

        {/* Recently Added Items */}
        <div className="bg-bg-surface rounded-xl border border-border overflow-hidden flex flex-col">
          <div className="px-4 py-3.5 border-b border-border flex items-center justify-between">
            <h3 className="text-sm font-semibold text-text-main">{t('recentlyAdded')}</h3>
            <Link
              href="/dashboard/inventory"
              className="text-xs font-medium text-primary hover:underline flex items-center gap-1"
            >
              {t('viewAll')} <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          {recentItems.length > 0 ? (
            <div className="divide-y divide-border-light flex-1">
              {recentItems.slice(0, 6).map((item) => {
                const st = getStatusIndicator(item.status);
                return (
                  <Link
                    key={item.id}
                    href="/dashboard/inventory"
                    className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-black/[0.02] transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 border border-border flex items-center justify-center overflow-hidden shrink-0">
                        {item.image_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={item.image_url}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          />
                        ) : (
                          <Package className="h-3.5 w-3.5 text-text-muted" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-text-main truncate">{item.name}</p>
                        <p className="text-[11px] text-text-muted truncate mt-0.5">
                          {item.item_code} · {item.category_name || '—'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-semibold text-text-main tabular-nums">
                        {item.quantity} <span className="font-normal text-text-muted">{item.unit}</span>
                      </p>
                      <p className={`text-[10px] mt-0.5 inline-flex items-center gap-1 ${st.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                        {t(item.status)}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <EmptyState title={t('noItemsYet')} message={t('addItemsToSee')} />
          )}
        </div>

        {/* Recent Activity */}
        <div className="bg-bg-surface rounded-xl border border-border overflow-hidden flex flex-col">
          <div className="px-4 py-3.5 border-b border-border flex items-center justify-between">
            <h3 className="text-sm font-semibold text-text-main">{t('recentActivity')}</h3>
            <Link
              href="/dashboard/activity"
              className="text-xs font-medium text-primary hover:underline flex items-center gap-1"
            >
              {t('viewAll')} <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          {recentActivities.length > 0 ? (
            <div className="divide-y divide-border-light flex-1">
              {recentActivities.slice(0, 6).map((activity) => (
                <div
                  key={activity.id}
                  className="px-4 py-3 flex items-start gap-2.5 hover:bg-black/[0.02] transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg bg-slate-100 border border-border-light flex items-center justify-center shrink-0 mt-0.5">
                    {getActivityIcon(activity.action)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-text-main leading-snug">
                      <span className="font-semibold">{activity.user_name || 'System'}</span>{' '}
                      <span className="text-text-muted">{activity.action}</span>{' '}
                      <span className="font-medium text-text-main">{activity.entity_name}</span>
                    </p>
                    <p className="text-[10px] text-text-muted mt-0.5">
                      {new Date(activity.created_at).toLocaleDateString(
                        lang === 'kh' ? 'km-KH' : 'en-US',
                        { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState title={t('noData')} message={t('addItemsToSee')} />
          )}
        </div>
      </div>
    </div>
  );
}
