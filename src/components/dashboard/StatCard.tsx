import React from 'react';
import { DashboardMetric } from '@/types/dashboard';

export default function StatCard({ metric }: { metric: DashboardMetric }) {
  const isUp = metric.trend === 'up';
  const isDown = metric.trend === 'down';
  const showChange = (isUp || isDown) && metric.change && metric.change !== '0%';

  return (
    <div className="p-4 sm:p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {metric.title}
        </span>
        {showChange && (
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium rounded-md ${
              isUp
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800'
                : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-200/60 dark:border-rose-800'
            }`}
          >
            {metric.change}
          </span>
        )}
      </div>

      <div className="mt-2.5 flex items-baseline gap-2">
        <span className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight tabular-nums">
          {metric.value}
        </span>
      </div>

      <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
        {metric.description}
      </p>
    </div>
  );
}
