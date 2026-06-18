"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(7,20,36,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(78,242,194,0.07)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black"
            style={{ background: "linear-gradient(135deg, #4EF2C2, #00d4ff)", color: "#071424" }}
          >
            FD
          </div>
          <span className="text-white font-black text-base tracking-tight">FinDNA</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "How It Works", href: "#how-it-works" },
            { label: "Features", href: "#features" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-slate-400 hover:text-white transition-colors"
              style={{ fontSize: "0.875rem", fontWeight: 500 }}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link href="/dashboard">
            <button className="btn-secondary" style={{ padding: "9px 18px", fontSize: "0.85rem" }}>
              Dashboard
            </button>
          </Link>
          <Link href="/onboarding">
            <button className="btn-primary" style={{ padding: "9px 20px", fontSize: "0.85rem" }}>
              Get Started
            </button>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
