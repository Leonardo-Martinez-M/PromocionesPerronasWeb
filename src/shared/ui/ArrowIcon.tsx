interface ArrowIconProps {
  className?: string;
}

/** Flecha diagonal ↗ usada en botones y enlaces. */
export function ArrowIcon({ className = "size-[18px]" }: ArrowIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M7 17L17 7M9 7h8v8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
