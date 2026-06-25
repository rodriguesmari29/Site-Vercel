import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { label: "Início", href: "#home" },
  { label: "Sobre", href: "#about" },
  { label: "Inspirações", href: "#inspirations" },
  { label: "Loja VIP", href: "#shop" },
  { label: "Galeria", href: "#gallery" },
  { label: "Equipe", href: "#team" },
  { label: "FAQ", href: "#faq" },
  { label: "Comunidade", href: "#community" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "rgba(10,10,10,0.92)"
          : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,174,239,0.2)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => handleNav("#home")} className="flex items-center gap-2 group">
          <div
            className="w-8 h-8 rounded flex items-center justify-center"
            style={{ background: "#00AEEF", boxShadow: "0 0 16px rgba(0,174,239,0.7)" }}
          >
            <span style={{ fontFamily: "var(--font-display)", fontSize: "12px", fontWeight: 900, color: "#0A0A0A" }}>
              BM
            </span>
          </div>
          <span
            className="hidden sm:block"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "13px",
              fontWeight: 700,
              color: "#FFFFFF",
              letterSpacing: "0.08em",
            }}
          >
            BORDERLAND<span style={{ color: "#00AEEF" }}> IN MADNESS</span>
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => handleNav(l.href)}
              className="text-sm transition-colors duration-200"
              style={{
                fontFamily: "var(--font-body)",
                color: "#9DCCDF",
                letterSpacing: "0.05em",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = "#00AEEF";
                (e.currentTarget as HTMLElement).style.textShadow = "0 0 8px rgba(0,174,239,0.6)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = "#9DCCDF";
                (e.currentTarget as HTMLElement).style.textShadow = "none";
              }}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={() => handleNav("#shop")}
            className="px-5 py-2 text-sm transition-all duration-200"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              fontSize: "11px",
              letterSpacing: "0.1em",
              background: "#00AEEF",
              color: "#0A0A0A",
              border: "none",
              borderRadius: "2px",
              cursor: "pointer",
              boxShadow: "0 0 16px rgba(0,174,239,0.5)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 28px rgba(0,174,239,0.8)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 16px rgba(0,174,239,0.5)";
            }}
          >
            COMPRAR VIP
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden"
            style={{
              background: "rgba(10,10,10,0.97)",
              borderBottom: "1px solid rgba(0,174,239,0.2)",
            }}
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              {navLinks.map((l) => (
                <button
                  key={l.href}
                  onClick={() => handleNav(l.href)}
                  className="text-left py-2 border-b text-sm"
                  style={{
                    fontFamily: "var(--font-body)",
                    color: "#9DCCDF",
                    borderColor: "rgba(0,174,239,0.1)",
                  }}
                >
                  {l.label}
                </button>
              ))}
              <button
                onClick={() => handleNav("#shop")}
                className="mt-2 py-3 text-center text-sm"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "11px",
                  letterSpacing: "0.1em",
                  background: "#00AEEF",
                  color: "#0A0A0A",
                  borderRadius: "2px",
                }}
              >
                COMPRAR VIP
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
