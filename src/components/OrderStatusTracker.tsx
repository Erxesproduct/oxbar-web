'use client';

import { CheckCircle2, Circle, Truck } from 'lucide-react';
import { ORDER_STATUS_STEPS, type OrderStatusId } from '@/data/delivery';

interface OrderStatusTrackerProps {
  currentStatus: OrderStatusId;
  onAdvanceStatus?: () => void;
}

export function OrderStatusTracker({
  currentStatus,
  onAdvanceStatus,
}: OrderStatusTrackerProps) {
  const activeIndex = ORDER_STATUS_STEPS.findIndex((s) => s.id === currentStatus);
  const isFinished = activeIndex >= ORDER_STATUS_STEPS.length - 1;

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Truck className="h-4 w-4 text-violet-700" />
          <h4 className="text-sm font-bold text-zinc-950">Захиалгын төлөв</h4>
        </div>
        {onAdvanceStatus && !isFinished && (
          <button
            type="button"
            onClick={onAdvanceStatus}
            className="cursor-pointer rounded-lg border border-violet-200 bg-violet-50 px-2.5 py-1 text-[11px] font-bold text-violet-800 hover:bg-violet-100"
          >
            Дараагийн шат →
          </button>
        )}
      </div>

      <ol className="mt-4 space-y-3">
        {ORDER_STATUS_STEPS.map((step, idx) => {
          const completed = idx <= activeIndex;
          const isCurrent = idx === activeIndex;
          return (
            <li key={step.id} className="flex items-start gap-2.5">
              {completed ? (
                <CheckCircle2
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isCurrent ? 'text-violet-700' : 'text-emerald-600'
                  }`}
                />
              ) : (
                <Circle className="mt-0.5 h-4 w-4 shrink-0 text-zinc-300" />
              )}
              <div>
                <div
                  className={`text-xs font-bold ${
                    completed ? 'text-zinc-950' : 'text-zinc-400'
                  }`}
                >
                  {step.label}
                </div>
                <div className="text-[11px] text-zinc-500">{step.description}</div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
