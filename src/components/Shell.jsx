export function Shell({ children, withNav = false }) {
  return (
    <div className="min-h-screen bg-mist flex justify-center">
      <div className="w-full max-w-md min-h-screen bg-mist flex flex-col relative">
        <div
          className={`flex-1 app-scroll overflow-y-auto px-5 pt-6 ${
            withNav ? "pb-28" : "pb-10"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export function TopBar({ title, onBack, right }) {
  return (
    <div className="flex items-center justify-between mb-5 min-h-[32px]">
      <div className="w-8">
        {onBack && (
          <button
            onClick={onBack}
            aria-label="Retour"
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white shadow-soft text-forest"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M19 12H5" />
              <path d="m11 18-6-6 6-6" />
            </svg>
          </button>
        )}
      </div>
      {title && (
        <h1 className="text-[15px] font-semibold text-forest-dark tracking-tight">
          {title}
        </h1>
      )}
      <div className="w-8 flex justify-end">{right}</div>
    </div>
  );
}
