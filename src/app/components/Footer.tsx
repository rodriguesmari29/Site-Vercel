import { MessageCircle, Instagram, Youtube } from "lucide-react";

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

const socials = [
  { icon: MessageCircle, href: "#", label: "Discord" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

function handleNav(href: string) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export function Footer() {
  return (
    <footer
      className="relative"
      style={{
        background: "#050D14",
        borderTop: "1px solid rgba(0,174,239,0.2)",
      }}
    >
      {/* Top accent line with glow */}
      <div
        className="h-px w-full"
        style={{ background: "linear-gradient(90deg, transparent, #00AEEF, transparent)", opacity: 0.5 }}
      />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded flex items-center justify-center"
                style={{ background: "#00AEEF", boxShadow: "0 0 16px rgba(0,174,239,0.6)" }}
              >
                <span style={{ fontFamily: "var(--font-display)", fontSize: "12px", fontWeight: 900, color: "#0A0A0A" }}>
                  BM
                </span>
              </div>
              <span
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
            </div>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "13px",
                color: "#6B8FA3",
                lineHeight: 1.7,
                maxWidth: "260px",
                marginBottom: "16px",
              }}
            >
              O servidor Minecraft Roleplay mais imersivo do Brasil. Sobreviva. Evolua. Domine.
            </p>
            {/* Server IP */}
            <div
              className="inline-flex items-center gap-2 px-3 py-2"
              style={{
                background: "rgba(0,174,239,0.08)",
                border: "1px solid rgba(0,174,239,0.25)",
                borderRadius: "2px",
              }}
            >
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: "#00AEEF", boxShadow: "0 0 6px #00AEEF", animation: "pulse 2s ease-in-out infinite" }}
              />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  color: "#00AEEF",
                  letterSpacing: "0.06em",
                }}
              >
                play.borderlandmadness.com
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div
              className="mb-5"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "9px",
                color: "rgba(0,174,239,0.6)",
                letterSpacing: "0.15em",
              }}
            >
              // NAVEGAÇÃO
            </div>
            <div className="grid grid-cols-2 gap-y-3 gap-x-4">
              {navLinks.map((l) => (
                <button
                  key={l.href}
                  onClick={() => handleNav(l.href)}
                  className="text-left transition-colors duration-200"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "13px",
                    color: "#6B8FA3",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#00AEEF")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#6B8FA3")}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Socials + Status */}
          <div>
            <div
              className="mb-5"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "9px",
                color: "rgba(0,174,239,0.6)",
                letterSpacing: "0.15em",
              }}
            >
              // REDES SOCIAIS
            </div>
            <div className="flex gap-3 mb-8">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-10 h-10 flex items-center justify-center transition-all duration-200"
                    style={{
                      background: "rgba(0,174,239,0.08)",
                      border: "1px solid rgba(0,174,239,0.2)",
                      borderRadius: "4px",
                      color: "#6B8FA3",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "#00AEEF";
                      (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,174,239,0.5)";
                      (e.currentTarget as HTMLElement).style.boxShadow = "0 0 14px rgba(0,174,239,0.3)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "#6B8FA3";
                      (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,174,239,0.2)";
                      (e.currentTarget as HTMLElement).style.boxShadow = "none";
                    }}
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>

            {/* Status panel */}
            <div
              className="p-3"
              style={{
                background: "rgba(0,174,239,0.05)",
                border: "1px solid rgba(0,174,239,0.15)",
                borderRadius: "4px",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: "#00FF88", boxShadow: "0 0 6px #00FF88" }}
                />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "#00FF88", letterSpacing: "0.08em" }}>
                  SISTEMA OPERACIONAL
                </span>
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "#6B8FA3", letterSpacing: "0.04em" }}>
                Uptime: 99.8% · TPS: 20 · Ping: &lt;12ms
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(0,174,239,0.1)" }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              color: "#3A5A6A",
              letterSpacing: "0.06em",
            }}
          >
            © 2024 Borderland in Madness · Todos os direitos reservados
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              color: "#3A5A6A",
              letterSpacing: "0.04em",
            }}
          >
            Não afiliado à Mojang Studios · Minecraft® é marca registrada da Mojang AB
          </span>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </footer>
  );
}
