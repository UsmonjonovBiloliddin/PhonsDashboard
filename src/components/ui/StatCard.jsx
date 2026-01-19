import React from "react";

function StatCard({ title, value, hint, icon: Icon, delta }) {
  const deltaNum = typeof delta === "number" ? delta : null;
  const deltaText =
    deltaNum === null
      ? null
      : `${deltaNum > 0 ? "+" : ""}${deltaNum.toFixed(1)}%`;

  const deltaClass =
    deltaNum === null
      ? ""
      : deltaNum >= 0
      ? "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300"
      : "bg-rose-500/10 text-rose-600 dark:bg-rose-400/10 dark:text-rose-300";

  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{title}</p>

          <p className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            {value}
          </p>

          {hint ? (
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              {hint}
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          {deltaText ? (
            <span className={`rounded-full px-2 py-1 text-[11px] font-semibold ${deltaClass}`}>
              {deltaText}
            </span>
          ) : null}

          {Icon ? (
            <span className="grid h-10 w-10 place-items-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-200">
              <Icon size={18} />
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default React.memo(StatCard);
