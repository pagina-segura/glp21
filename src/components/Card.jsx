export function Card({ children, className = "", ...rest }) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-card p-5 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export function Badge({ children, tone = 0 }) {
  const styles = [
    "bg-sage-soft text-forest",
    "bg-sand-dark text-forest-dark",
    "bg-forest-light text-white",
  ];
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${styles[tone]}`}
    >
      {children}
    </span>
  );
}

export function PrimaryButton({ children, className = "", ...rest }) {
  return (
    <button
      className={`w-full bg-forest hover:bg-forest-dark active:scale-[0.98] transition-all text-white font-semibold text-[15px] rounded-2xl py-4 shadow-card disabled:opacity-50 disabled:active:scale-100 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ children, className = "", ...rest }) {
  return (
    <button
      className={`w-full bg-white hover:bg-sage-soft active:scale-[0.98] transition-all text-forest-dark font-medium text-[15px] rounded-2xl py-3.5 border border-sage-light ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
