import React from "react";
import { motion } from "framer-motion";

export function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-2">
        {eyebrow && <p className="am-eyebrow text-brand-300">{eyebrow}</p>}
        <h2 className="am-title">{title}</h2>
        {description && <p className="am-subtitle max-w-2xl">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

const TONES = {
  brand: "text-brand-300 bg-brand-500/10 border-brand-500/20",
  signal: "text-signal-400 bg-signal-400/10 border-signal-400/20",
  amber: "text-amber-300 bg-amber-400/10 border-amber-400/20",
  rose: "text-rose-300 bg-rose-400/10 border-rose-400/20",
  neutral: "text-gray-300 bg-ink-600 border-line",
};

export function StatCard({ label, value, hint, icon: Icon, tone = "brand", index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="am-card am-card-hover flex flex-col gap-4 p-5"
    >
      <div className="flex items-center justify-between">
        <p className="am-eyebrow">{label}</p>
        {Icon && (
          <span className={`flex h-8 w-8 items-center justify-center rounded-lg border ${TONES[tone]}`}>
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <p className="font-display text-3xl font-semibold tracking-tight text-gray-50">{value}</p>
        {hint && <p className="text-xs text-gray-500">{hint}</p>}
      </div>
    </motion.div>
  );
}

export function Panel({ title, description, action, children, className = "", bodyClassName = "" }) {
  return (
    <section className={`am-card flex flex-col ${className}`}>
      {(title || action) && (
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
          <div className="flex flex-col gap-0.5">
            {title && <h3 className="font-display text-sm font-semibold text-gray-100">{title}</h3>}
            {description && <p className="text-xs text-gray-500">{description}</p>}
          </div>
          {action}
        </div>
      )}
      <div className={`flex-1 p-5 ${bodyClassName}`}>{children}</div>
    </section>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-10 text-center">
      {Icon && (
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-ink-700 text-gray-500">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      )}
      <p className="text-sm font-medium text-gray-200">{title}</p>
      {description && <p className="max-w-xs text-xs leading-relaxed text-gray-500">{description}</p>}
      {action}
    </div>
  );
}

export function StatusBadge({ status }) {
  const s = String(status || "Pending").toLowerCase();
  const tone =
    s === "approved" || s === "accepted" || s === "completed" || s === "solved"
      ? "border-signal-400/30 bg-signal-400/10 text-signal-400"
      : s === "rejected" || s === "declined" || s === "failed"
      ? "border-rose-400/30 bg-rose-400/10 text-rose-300"
      : "border-amber-400/30 bg-amber-400/10 text-amber-300";
  return (
    <span className={`am-badge capitalize ${tone}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status || "Pending"}
    </span>
  );
}

export const chartPalette = ["#4F7BFF", "#2DD4BF", "#F5B544", "#93AEFF", "#F472B6"];
