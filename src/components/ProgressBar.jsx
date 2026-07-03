export function ProgressBar({ value, label, sublabel, color = "bg-forest" }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div>
      {(label || sublabel) && (
        <div className="flex items-center justify-between mb-2">
          {label && <span className="text-sm font-medium text-forest-dark">{label}</span>}
          {sublabel && <span className="text-sm font-semibold text-forest">{sublabel}</span>}
        </div>
      )}
      <div className="w-full h-2.5 rounded-full bg-sage-soft overflow-hidden">
        <div
          className={`h-full rounded-full ${color} transition-all duration-700 ease-out`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
