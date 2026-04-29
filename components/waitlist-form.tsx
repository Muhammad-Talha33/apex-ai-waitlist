"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/config/site";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "duplicate" | "error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setStatus("loading");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.status === 409) {
        setStatus("duplicate");
        return;
      }
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again.");
    }
  };

  if (status === "success" || status === "duplicate") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-2 py-4"
      >
        <div className="flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.06] border border-white/[0.1] mb-1">
          <Check size={16} className="text-[#ededed]" />
        </div>
        <p className="text-[15px] font-medium text-[#ededed]">
          {status === "duplicate" ? "You're already on the list." : siteConfig.waitlist.successHeading}
        </p>
        <p className="text-[13px] text-[#666] max-w-xs text-center">
          {status === "duplicate"
            ? "We already have your email. We'll be in touch soon."
            : siteConfig.waitlist.successBody}
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <div
        className="flex flex-col sm:flex-row sm:items-center sm:p-1.5 gap-2 sm:gap-0 sm:rounded-xl sm:border sm:border-[#1c1c1c] sm:bg-[#080808]"
        style={{
          boxShadow:
            "0 0 0 1px rgba(255,255,255,0.02), inset 0 1px 0 rgba(255,255,255,0.03)",
        }}
      >
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          placeholder={siteConfig.waitlist.inputPlaceholder}
          required
          className="flex-1 bg-[#080808] sm:bg-transparent border border-[#1c1c1c] sm:border-0 rounded-xl sm:rounded-none px-4 py-3 sm:px-3 sm:py-2 text-[14px] text-[#ededed] placeholder:text-[#444] outline-none min-w-0 w-full"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2 rounded-xl sm:rounded-lg text-[13px] font-medium text-black bg-[#ededed] hover:bg-white disabled:opacity-50 transition-all duration-200 whitespace-nowrap w-full sm:w-auto shrink-0"
        >
          {status === "loading" ? (
            <span className="flex items-center gap-1.5">
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="block w-3 h-3 border border-black/40 border-t-black rounded-full"
              />
              Joining…
            </span>
          ) : (
            <>
              {siteConfig.waitlist.ctaButton}
              <ArrowRight size={13} />
            </>
          )}
        </button>
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-[12px] text-red-400/80 mt-2 px-1"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
