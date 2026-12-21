export type SocialNetwork = "tiktok" | "instagram" | "facebook";

export const SOCIAL_HOVER_CLASSES: Record<SocialNetwork, string> = {
  tiktok:
    "hover:bg-[#111] hover:text-white hover:ring-[#111] dark:hover:bg-white dark:hover:text-[#111] dark:hover:ring-white",
  instagram:
    "hover:bg-[linear-gradient(180deg,#6B38FB_0%,#C13584_44%,#E1306C_68%,#FCAF45_100%)] hover:text-white hover:ring-transparent",
  facebook: "hover:bg-[#1877F2] hover:text-white hover:ring-[#1877F2]",
};

interface SocialIconProps {
  network: SocialNetwork;
  className?: string;
}

/** Monochrome social glyphs that inherit currentColor so hover brand fills transition smoothly. */
export function SocialIcon({ network, className = "size-5" }: SocialIconProps) {
  if (network === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" className={`${className} shrink-0 fill-current`} aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
      </svg>
    );
  }

  if (network === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        className={`${className} shrink-0`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0 fill-current`} aria-hidden="true">
      <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.5-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3H10v8h3.5Z" />
    </svg>
  );
}
