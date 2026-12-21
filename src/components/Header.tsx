import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "../data/site";
import Button from "./Button";
import Logo from "./Logo";

export default function Header() {
  const [open, setOpen] = useState(false);

  // Lock page scrolling while the mobile menu is open, close it with Escape.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // If the screen becomes wide (e.g. tablet rotated), close the mobile menu.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-black/70 pt-[env(safe-area-inset-top)] backdrop-blur-md [-webkit-backdrop-filter:blur(12px)]"
      >
        <div className="page-x mx-auto flex h-16 max-w-7xl items-center justify-between sm:h-20">
          <Logo />

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/80 transition-colors hover:text-brand"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <Button href="#contact" variant="outline" className="hidden lg:inline-flex">
            Let&apos;s Talk
          </Button>

          {/* Mobile menu button (44x44 touch target) */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="page-x fixed inset-0 z-40 overflow-y-auto bg-black pb-[max(2rem,env(safe-area-inset-bottom))] pt-[calc(env(safe-area-inset-top)+5rem)] lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                  className="flex min-h-[56px] items-center border-b border-white/10 text-2xl font-semibold text-white active:text-brand"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <Button href="#contact" onClick={close} className="mt-8 w-full">
              Let&apos;s Talk
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}