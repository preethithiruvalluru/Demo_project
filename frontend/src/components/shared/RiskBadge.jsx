function RiskBadge({ level }) {
  const map = {
    normal: {
      label: "Normal",
      className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/40"
    },
    warning: {
      label: "Warning",
      className: "bg-amber-500/10 text-amber-400 border-amber-500/40"
    },
    high_risk: {
      label: "High Risk",
      className: "bg-rose-500/10 text-rose-400 border-rose-500/40"
    }
  };

  const meta = map[level] ?? map.normal;

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${meta.className}`}
    >
      {meta.label}
    </span>
  );
}

export default RiskBadge;

