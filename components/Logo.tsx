type LogoProps = {
  className?: string;
  showText?: boolean;
};

/** Logo AM Technique — monogramma + wordmark. Facilmente sostituibile. */
export function Logo({ className = '', showText = true }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="40" height="40" rx="11" fill="url(#am-grad)" />
        <path
          d="M11 28 L16.5 12 L20 22 L23.5 12 L29 28"
          stroke="white"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <defs>
          <linearGradient id="am-grad" x1="0" y1="0" x2="40" y2="40">
            <stop stopColor="#0a84ff" />
            <stop offset="1" stopColor="#0047b3" />
          </linearGradient>
        </defs>
      </svg>
      {showText && (
        <span className="font-display text-lg font-bold tracking-tight">
          AM<span className="text-electric-500"> Technique</span>
        </span>
      )}
    </span>
  );
}
