import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import BrandLogo from "./BrandLogo";
import { getWhatsAppUrl } from "../data/portfolioData";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/director", label: "About" },
  { to: "/commercial", label: "Commercial" },
  { to: "/events", label: "Events" },
  { to: "/edits", label: "Edits" },
];

export default function Navbar({ introDone = true }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-[#d9c3b0]/12 bg-[#140d0a]/96 shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
          : "border-b border-[#d9c3b0]/10 bg-[#140d0a]/90"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-14">
        <div className="flex items-center gap-8 lg:gap-10">
          <Link
            to="/"
            aria-label="Shutterflix Home"
            className="flex items-center focus:outline-none"
          >
            <BrandLogo priority className="h-5 sm:h-6 w-auto" />
          </Link>

          <nav className="hidden md:flex items-center gap-6 lg:gap-7" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `relative text-[13px] font-medium tracking-wide transition-colors ${
                    isActive
                      ? "text-[#d9c3b0]"
                      : "text-[#d9c3b0]/65 hover:text-[#d9c3b0]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-[#d71920]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
            <Link
              to="/#contact"
              onClick={() => {
                if (location.pathname === "/") {
                  const el = document.getElementById("contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="text-[13px] font-medium tracking-wide text-[#d9c3b0]/65 transition-colors hover:text-[#d9c3b0]"
            >
              Contact
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex btn-red-pill px-5 py-2 text-xs tracking-wide"
          >
            <span>Book a Shoot</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/85 bg-[#1a110d] text-[#d9c3b0] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#d9c3b0]/10 bg-[#140d0a]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-md px-3 py-2.5 text-sm font-medium ${
                      isActive
                        ? "bg-[#d71920]/15 text-[#d71920]"
                        : "text-[#d9c3b0]/80 hover:bg-[#1a110d]"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/#contact"
                onClick={() => {
                  setMobileOpen(false);
                  if (location.pathname === "/") {
                    const el = document.getElementById("contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="flex min-h-[44px] items-center rounded-md px-3 py-2.5 text-sm font-medium text-[#d9c3b0]/80 hover:bg-[#1a110d]"
              >
                Contact
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 btn-red-pill min-h-[44px] px-5 py-3 text-xs uppercase tracking-wider"
              >
                <span>Book a Shoot</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
