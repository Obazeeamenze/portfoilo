import type { ReactNode } from "react";
import { motion } from "framer-motion";

/** Wraps a shape so it floats gently up and down. */
function Float({
  children,
  className,
  distance = 12,
  duration = 6,
}: {
  children: ReactNode;
  className: string;
  distance?: number;
  duration?: number;
}) {
  return (
    <motion.div
      className={`absolute ${className}`}
      animate={{ y: [0, -distance, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

const dots =
  "[background-image:radial-gradient(#FF6A00_1.5px,transparent_1.5px)] [background-size:14px_14px]";

/**
 * Orange triangles, diamonds, dotted patterns and glowing lines.
 * They sit at the edges and never block clicks (pointer-events-none).
 * On phones the big shapes are hidden so nothing touches the portrait or text.
 */
export default function Decorations() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* big orange triangle, top right (tablet and up) */}
      <Float className="right-10 top-28 hidden sm:block lg:right-16" distance={14} duration={7}>
        <div className="h-16 w-16 bg-brand opacity-90 [clip-path:polygon(50%_0,0_100%,100%_100%)] lg:h-24 lg:w-24" />
      </Float>

      {/* small triangle, bottom left */}
      <Float className="bottom-16 left-3 sm:bottom-20 sm:left-8" distance={10} duration={5}>
        <div className="h-5 w-5 rotate-12 bg-brand [clip-path:polygon(50%_0,0_100%,100%_100%)] sm:h-8 sm:w-8" />
      </Float>

      {/* orange diamond outline, bottom right */}
      <Float className="bottom-24 right-4 sm:right-12" distance={10} duration={6.5}>
        <div className="h-4 w-4 rotate-45 border-2 border-brand sm:h-7 sm:w-7" />
      </Float>

      {/* silver diamond, middle (large screens only) */}
      <Float className="left-[47%] top-[30%] hidden lg:block" distance={8} duration={5.5}>
        <div className="h-4 w-4 rotate-45 bg-gradient-to-br from-white to-neutral-500" />
      </Float>

      {/* dotted patterns */}
      <div className={`absolute right-3 top-[42%] hidden h-20 w-20 opacity-50 sm:block lg:h-28 lg:w-28 ${dots}`} />
      <div className={`absolute bottom-8 left-0 hidden h-20 w-24 opacity-40 md:block ${dots}`} />

      {/* glowing lines (tablet and up) */}
      <div className="absolute -left-10 top-[22%] hidden h-px w-56 rotate-[-25deg] bg-gradient-to-r from-transparent via-brand to-transparent shadow-glow md:block" />
      <div className="absolute -right-10 bottom-[18%] hidden h-px w-60 rotate-[-25deg] bg-gradient-to-r from-transparent via-brand to-transparent shadow-glow sm:block" />
    </div>
  );
}
