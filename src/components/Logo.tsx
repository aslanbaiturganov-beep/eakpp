export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width="40" height="40" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#CDE7FE" />
            <stop offset="60%" stopColor="#7DB5E6" />
            <stop offset="100%" stopColor="#4C769E" />
          </linearGradient>
        </defs>
        {/* stylized brain + leaf */}
        <path
          d="M32 6c-8 0-14 5-14 12 0 2 .5 4 1.5 5.5C16 25 14 28 14 32c0 4 2 7 5.5 8.5C18.5 42 18 44 18 46c0 7 6 12 14 12s14-5 14-12c0-2-.5-4-1.5-5.5C48 39 50 36 50 32c0-4-2-7-5.5-8.5C45.5 22 46 20 46 18c0-7-6-12-14-12z"
          fill="url(#lg)"
          opacity="0.9"
        />
        <path
          d="M32 14c0 8-4 14-10 16 6 2 10 8 10 16 0-8 4-14 10-16-6-2-10-8-10-16z"
          fill="#fff"
          opacity="0.55"
        />
      </svg>
      <div className="leading-tight">
        <div className="text-lg font-semibold tracking-tight text-foreground">ЕАКПП</div>
        <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Ассоциация КПТ
        </div>
      </div>
    </div>
  );
}
