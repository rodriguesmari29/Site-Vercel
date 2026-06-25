import { motion } from "motion/react";
import { MessageCircle, Instagram, Youtube } from "lucide-react";

function TikTokIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.31 6.31 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.19 8.19 0 004.79 1.52V6.76a4.85 4.85 0 01-1.02-.07z" />
    </svg>
  );
}

const socials = [
  {
    icon: MessageCircle,
    name: "Discord",
    handle: "discord.gg/borderlandmadness",
    desc: "Central da comunidade. Anúncios, suporte, recrutamento de facções e muito mais.",
    color: "#5865F2",
    members: "8.2K membros",
    tag: "PRINCIPAL",
  },
  {
    icon: Instagram,
    name: "Instagram",
    handle: "@borderlandmadness",
    desc: "Bastidores, artes exclusivas, teasers de eventos e atualizações visuais do servidor.",
    color: "#E1306C",
    members: "3.4K seguidores",
    tag: "VISUAL",
  },
  {
    icon: TikTokIcon,
    name: "TikTok",
    handle: "@borderlandmadness",
    desc: "Momentos épicos, highlights de batalhas e clipes dos melhores momentos do servidor.",
    color: "#010101",
    members: "12K seguidores",
    tag: "CLIPES",
  },
  {
    icon: Youtube,
    name: "YouTube",
    handle: "Borderland in Madness",
    desc: "Documentários de eventos, trailers de temporadas e tutoriais completos do servidor.",
    color: "#FF0000",
    members: "5.1K inscritos",
    tag: "VÍDEOS",
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="inline-flex items-center gap-2 mb-4 px-3 py-1"
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: "10px",
        color: "#00AEEF",
        border: "1px solid rgba(0,174,239,0.3)",
        borderRadius: "2px",
        letterSpacing: "0.15em",
        background: "rgba(0,174,239,0.05)",
      }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#00AEEF" }} />
      {children}
    </div>
  );
}

export function Community() {
  return (
    <section
      id="community"
      className="relative py-28 px-6"
      style={{
        background: "linear-gradient(180deg, #0A0A0A 0%, #050D14 50%, #0A0A0A 100%)",
      }}
    >
      {/* Glowing accent lines */}
      <div
        className="absolute left-0 right-0 h-px top-0"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,174,239,0.4), transparent)" }}
      />

      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,174,239,0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,174,239,0.4) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel>COMUNIDADE · 007</SectionLabel>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: "0.04em",
              lineHeight: 1.15,
              marginBottom: "1rem",
            }}
          >
            ENTRE NA{" "}
            <span style={{ color: "#00AEEF", textShadow: "0 0 20px rgba(0,174,239,0.5)" }}>
              REDE
            </span>
          </motion.h2>
          <p style={{ fontFamily: "var(--font-body)", color: "#6B8FA3", fontSize: "14px", maxWidth: "440px", margin: "0 auto" }}>
            Conecte-se com milhares de jogadores, acompanhe os eventos e fique por dentro de tudo que acontece no universo Borderland.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {socials.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.a
                key={s.name}
                href="#"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative block p-6 group"
                style={{
                  background: "rgba(13,21,32,0.85)",
                  border: "1px solid rgba(0,174,239,0.15)",
                  borderRadius: "4px",
                  backdropFilter: "blur(8px)",
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = `${s.color}66`;
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 0 30px ${s.color}22`;
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,174,239,0.15)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                {/* Corner */}
                <div
                  className="absolute top-0 right-0 w-4 h-4"
                  style={{ borderTop: "1px solid rgba(0,174,239,0.3)", borderRight: "1px solid rgba(0,174,239,0.3)" }}
                />

                {/* Tag */}
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="px-2 py-0.5"
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "9px",
                      color: "#00AEEF",
                      border: "1px solid rgba(0,174,239,0.3)",
                      borderRadius: "2px",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {s.tag}
                  </div>
                </div>

                {/* Icon */}
                <div
                  className="w-12 h-12 flex items-center justify-center mb-4"
                  style={{
                    background: `${s.color}22`,
                    border: `1px solid ${s.color}44`,
                    borderRadius: "4px",
                    color: s.color,
                    transition: "all 0.3s",
                  }}
                >
                  <Icon size={22} />
                </div>

                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    letterSpacing: "0.04em",
                    marginBottom: "4px",
                  }}
                >
                  {s.name}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "10px",
                    color: "rgba(0,174,239,0.6)",
                    letterSpacing: "0.06em",
                    marginBottom: "12px",
                  }}
                >
                  {s.members}
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "12px",
                    color: "#6B8FA3",
                    lineHeight: 1.7,
                    marginBottom: "16px",
                  }}
                >
                  {s.desc}
                </p>

                {/* CTA */}
                <div
                  className="flex items-center gap-2"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "10px",
                    color: "#00AEEF",
                    letterSpacing: "0.1em",
                    transition: "gap 0.3s",
                  }}
                >
                  <span>ACESSAR</span>
                  <span style={{ fontSize: "14px" }}>→</span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
