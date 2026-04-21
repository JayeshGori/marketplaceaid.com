import Link from "next/link";

interface LogoProps {
  variant?: "full" | "mark";
  showTagline?: boolean;
  className?: string;
  href?: string | null;
}

export function LogoMark({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Marketplace Aid"
    >
      {/* Orange triangle (behind, on right) */}
      <path
        d="M138 10 L194 138 L82 138 Z"
        fill="none"
        stroke="#EE6524"
        strokeWidth="13"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* Blue main A-shape triangle (front, on left) */}
      <path
        d="M72 5 L6 138 L138 138 Z"
        fill="none"
        stroke="#2563EB"
        strokeWidth="13"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* Inner A bar */}
      <path
        d="M72 62 L44 118 L100 118"
        fill="none"
        stroke="#2563EB"
        strokeWidth="10"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Logo({
  variant = "full",
  showTagline = false,
  className = "",
  href = "/",
}: LogoProps) {
  const content = (
    <div className={`flex items-center gap-3 group ${className}`}>
      <LogoMark className="w-10 h-10 sm:w-11 sm:h-11 transition-transform group-hover:-translate-y-0.5" />
      {variant === "full" && (
        <div className="flex flex-col leading-tight">
          <span className="text-base sm:text-lg font-bold text-white tracking-[0.2em] uppercase">
            Marketplace <span className="text-accent-400">Aid</span>
          </span>
          {showTagline && (
            <span className="text-[11px] text-accent-400 tracking-wide mt-0.5 font-medium">
              Transforming your Digital Presence
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (!href) return content;

  return (
    <Link href={href} className="inline-flex">
      {content}
    </Link>
  );
}
