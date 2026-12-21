import { profile } from "../data/site";
import Logo from "./Logo";
import SocialIcons from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="page-x border-t border-ink-line pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <Logo gradientId="silver-diamond-footer" />
          <p className="mt-1 text-sm text-white/60">
            {profile.fullName} · {profile.title}
          </p>
        </div>
        <SocialIcons />
      </div>
      <p className="mt-8 text-center text-xs text-white/40">
        © {new Date().getFullYear()} {profile.brand}. All rights reserved.
      </p>
    </footer>
  );
}