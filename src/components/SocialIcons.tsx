import { motion } from "framer-motion";
import { socials } from "../data/site";

export default function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {socials.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <motion.a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.92 }}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 active:border-brand active:text-brand [@media(hover:hover)]:hover:border-brand [@media(hover:hover)]:hover:text-brand"
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </motion.a>
        </li>
      ))}
    </ul>
  );
}
