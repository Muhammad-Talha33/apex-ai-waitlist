"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          backdropFilter: "blur(20px) saturate(180%)",
          WebkitBackdropFilter: "blur(20px) saturate(180%)",
          background: scrolled ? "rgba(0,0,0,0.75)" : "rgba(0,0,0,0.4)",
          borderBottom: scrolled ? "1px solid #1c1c1c" : "1px solid transparent",
          transition: "background 0.3s ease, border-color 0.3s ease",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 group">
            <span
              className="text-sm font-semibold text-[#ededed]"
              style={{ letterSpacing: "-0.02em" }}
            >
              {siteConfig.name}
            </span>
            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md border border-[#2a2a2a] text-[#666] group-hover:border-[#3a3a3a] group-hover:text-[#888] transition-colors">
              beta
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {siteConfig.nav.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[13px] text-[#666] hover:text-[#aaa] px-3 py-1.5 rounded-lg hover:bg-white/[0.03] transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={siteConfig.nav.ctaHref}
              className="hidden md:flex items-center gap-1.5 text-[13px] font-medium text-[#ededed] bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.08] hover:border-white/[0.14] px-3.5 py-1.5 rounded-lg transition-all duration-200"
            >
              {siteConfig.nav.ctaLabel}
              <ChevronRight size={13} className="opacity-50" />
            </a>
            <button
              className="md:hidden text-[#666] hover:text-[#aaa] transition-colors p-1"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-14 left-0 right-0 z-40 border-b border-[#1c1c1c]"
            style={{
              background: "rgba(0,0,0,0.92)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
              {siteConfig.nav.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-[14px] text-[#888] hover:text-[#ccc] py-2 px-3 rounded-lg hover:bg-white/[0.04] transition-all"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={siteConfig.nav.ctaHref}
                onClick={() => setMobileOpen(false)}
                className="mt-2 text-[14px] font-medium text-[#ededed] bg-white/[0.06] border border-white/[0.08] px-3 py-2 rounded-lg text-center"
              >
                {siteConfig.nav.ctaLabel}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
