import { profile } from "../data/site";

interface LogoProps {
  /** unique id so two logos on one page do not clash */
  gradientId?: string;
}

export default function Logo({ gradientId = "silver-diamond" }: LogoProps) {
  return (
    <a href="#home" className="flex min-h-[44px] items-center gap-2.5" aria-label={`${profile.brand} home`}>
      <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#b8b8b8" />
            <stop offset="100%" stopColor="#6e6e6e" />
          </linearGradient>
        </defs>
        <polygon points="16,1 31,16 16,31 1,16" fill={`url(#${gradientId})`} />
        <polygon points="16,1 31,16 16,16" fill="#ffffff" opacity="0.55" />
      </svg>
      <span className="text-lg font-bold tracking-tight text-white sm:text-xl">
        {profile.brand}
      </span>
    </a>
  );
}
