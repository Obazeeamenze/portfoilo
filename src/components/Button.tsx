import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface ButtonProps {
  href: string;
  variant?: "solid" | "outline";
  external?: boolean;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

export default function Button({
  href,
  variant = "solid",
  external = false,
  className = "",
  onClick,
  children,
}: ButtonProps) {
  return (
    <motion.a
      href={href}
      onClick={onClick}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2 }}
      className={`btn ${variant === "solid" ? "btn-solid" : "btn-outline"} ${className}`}
    >
      {children}
    </motion.a>
  );
}
