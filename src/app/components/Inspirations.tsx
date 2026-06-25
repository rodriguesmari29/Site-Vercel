import { motion } from "motion/react";

const TECH_IMG = "https://images.unsplash.com/photo-1651505942687-efc26cb528ba?w=800&h=500&fit=crop&auto=format";
const CITY_IMG = "https://images.unsplash.com/photo-1573767291321-c0af2eaf5266?w=800&h=500&fit=crop&auto=format";
const STREET_IMG = "https://images.unsplash.com/photo-1727534949079-3e08e7aa5fc0?w=800&h=500&fit=crop&auto=format";
const BUILDING_IMG = "https://images.unsplash.com/photo-1727812518460-c6e23605e76e?w=800&h=500&fit=crop&auto=format";

const inspirations = [
  {
    number: "01",
    title: "Alice in Borderland",
    subtitle: "Sobrevivência & Tensão",
    desc: "Desafios psicológicos extremos, jogos de vida e morte e a constante sensação de que as regras do mundo podem mudar a qualquer momento. Uma inspiração direta para a atmosfera do servidor.",
    image: STREET_IMG,
    alt: "Rua escura e misteriosa à noite",
    tag: "ORIGEM",
  },
  {
    number: "02",
    title: "Cyberpunk",
    subtitle: "Tecnologia & Futuro",
    desc: "Estética neon, metrópoles distópicas, implantes e realidades paralelas. O visual do servidor é profundamente inspirado no universo cyberpunk, criando uma identidade visual única e imersiva.",
    image: CITY_IMG,
    alt: "Cidade cyberpunk à noite com luzes neon",
    tag: "VISUAL",
  },
  {
    number: "03",
    title: "RPG Narrativo",
    subtitle: "Histórias & Personagens",
    desc: "Cada jogador é o protagonista de sua própria aventura. Sistemas de progressão, facções com lore profundo e eventos que moldam a história coletiva do servidor.",
    image: TECH_IMG,
    alt: "Interface de computador futurista",
    tag: "GAMEPLAY",
  },
  {
    number: "04",
    title: "Minecraft SMP",
    subtitle: "Criatividade & Comunidade",
    desc: "A base de tudo: interação social genuína, construção colaborativa e a liberdade que só o Minecraft oferece. Um mundo sandbox onde sua imaginação é o único limite.",
    image: BUILDING_IMG,
    alt: "Construção arquitetônica iluminada à noite",
    tag: "BASE",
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

function InspirationCard({
  number, title, subtitle, desc, image, alt, tag, index,
}: (typeof inspirations)[0] & { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="relative overflow-hidden group"
      style={{
        background: "rgba(13,21,32,0.9)",
        border: "1px solid rgba(0,174,239,0.2)",
        borderRadius: "4px",
        backdropFilter: "blur(8px)",
        transition: "all 0.4s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,174,239,0.5)";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(0,174,239,0.15)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,174,239,0.2)";
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: "220px" }}>
        <img
          src={image}
          alt={alt}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, transparent 30%, rgba(13,21,32,0.95) 100%)",
          }}
        />
        {/* Number + Tag */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              color: "rgba(0,174,239,0.8)",
              letterSpacing: "0.1em",
            }}
          >
            [{number}]
          </span>
          <span
            className="px-2 py-0.5"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "9px",
              color: "#0A0A0A",
              background: "#00AEEF",
              borderRadius: "2px",
              letterSpacing: "0.1em",
            }}
          >
            {tag}
          </span>
        </div>
        {/* Holographic scan line */}
        <div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
          style={{
            background: "linear-gradient(90deg, transparent 0%, rgba(0,174,239,0.06) 50%, transparent 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            color: "#00AEEF",
            letterSpacing: "0.12em",
            marginBottom: "6px",
          }}
        >
          {subtitle}
        </div>
        <h3
          className="mb-3"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "18px",
            fontWeight: 700,
            color: "#FFFFFF",
            letterSpacing: "0.04em",
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            color: "#6B8FA3",
            lineHeight: 1.7,
          }}
        >
          {desc}
        </p>
        {/* Bottom glow accent */}
        <div
          className="mt-4 h-px"
          style={{
            background: "linear-gradient(90deg, #00AEEF, transparent)",
            opacity: 0.4,
          }}
        />
      </div>
    </motion.div>
  );
}

export function Inspirations() {
  return (
    <section
      id="inspirations"
      className="relative py-28 px-6"
      style={{ background: "#0A0A0A" }}
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(rgba(0,174,239,0.6) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel>INSPIRAÇÕES · 002</SectionLabel>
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
            }}
          >
            AS ORIGENS DO{" "}
            <span style={{ color: "#00AEEF", textShadow: "0 0 20px rgba(0,174,239,0.5)" }}>
              UNIVERSO
            </span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {inspirations.map((insp, i) => (
            <InspirationCard key={insp.title} {...insp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
