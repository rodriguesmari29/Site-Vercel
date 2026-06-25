import { motion } from "motion/react";
import {
  Users, Coins, Shield, Zap, Target, Star, Sword, Globe,
} from "lucide-react";

const features = [
  { icon: Users, title: "Sistema de Roleplay", desc: "Crie personagens únicos com histórias ricas e interaja com outros jogadores em narrativas imersivas." },
  { icon: Coins, title: "Economia Avançada", desc: "Mercado dinâmico, empresas, negociações e sistema financeiro gerido pelos próprios jogadores." },
  { icon: Shield, title: "Facções", desc: "Junte-se ou crie facções poderosas. Conquiste territórios, estabeleça alianças e rivalize com inimigos." },
  { icon: Zap, title: "Eventos Exclusivos", desc: "Eventos semanais e sazonais com recompensas únicas, batalhas épicas e desafios narrativos." },
  { icon: Target, title: "Missões", desc: "Centenas de missões com diferentes níveis de dificuldade e recompensas exclusivas para cada herói." },
  { icon: Star, title: "Sistema de Reputação", desc: "Suas escolhas têm peso. Construa sua reputação no servidor e seja temido ou respeitado." },
  { icon: Sword, title: "Itens Exclusivos", desc: "Equipamentos únicos, armas customizadas e cosméticos que só existem no Borderland in Madness." },
  { icon: Globe, title: "Mundo Persistente", desc: "Um mundo vivo que evolui com as ações dos jogadores. Cada decisão molda a história coletiva." },
];

function FeatureCard({
  icon: Icon, title, desc, index,
}: {
  icon: React.ElementType; title: string; desc: string; index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="relative p-6 group cursor-default"
      style={{
        background: "rgba(13,21,32,0.8)",
        border: "1px solid rgba(0,174,239,0.15)",
        borderRadius: "4px",
        backdropFilter: "blur(8px)",
        transition: "all 0.3s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,174,239,0.6)";
        (e.currentTarget as HTMLElement).style.background = "rgba(0,174,239,0.05)";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(0,174,239,0.15), inset 0 0 30px rgba(0,174,239,0.03)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,174,239,0.15)";
        (e.currentTarget as HTMLElement).style.background = "rgba(13,21,32,0.8)";
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
      }}
    >
      {/* Corner accent */}
      <div
        className="absolute top-0 left-0 w-4 h-4"
        style={{
          borderTop: "1px solid #00AEEF",
          borderLeft: "1px solid #00AEEF",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-4 h-4"
        style={{
          borderBottom: "1px solid #00AEEF",
          borderRight: "1px solid #00AEEF",
        }}
      />

      <div
        className="w-10 h-10 flex items-center justify-center mb-4"
        style={{
          background: "rgba(0,174,239,0.1)",
          border: "1px solid rgba(0,174,239,0.3)",
          borderRadius: "4px",
        }}
      >
        <Icon size={20} style={{ color: "#00AEEF" }} />
      </div>

      <h3
        className="mb-2"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "13px",
          fontWeight: 700,
          color: "#FFFFFF",
          letterSpacing: "0.06em",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "13px",
          color: "#6B8FA3",
          lineHeight: 1.6,
        }}
      >
        {desc}
      </p>
    </motion.div>
  );
}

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
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: "#00AEEF", boxShadow: "0 0 6px #00AEEF" }}
      />
      {children}
    </div>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="relative py-28 px-6"
      style={{
        background: "linear-gradient(180deg, #0A0A0A 0%, #050D14 50%, #0A0A0A 100%)",
      }}
    >
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,174,239,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,174,239,0.5) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <SectionLabel>SISTEMA · 001</SectionLabel>
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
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
            O QUE É{" "}
            <span style={{ color: "#00AEEF", textShadow: "0 0 20px rgba(0,174,239,0.5)" }}>
              BORDERLAND IN MADNESS?
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1rem",
              color: "#6B8FA3",
              lineHeight: 1.8,
            }}
          >
            Borderland in Madness é um servidor SMP Roleplay de Minecraft onde cada jogador escreve sua própria história.
            Um mundo persistente governado por facções, economias reais, missões épicas e conflitos entre grupos rivais.
            Aqui, suas escolhas definem quem você é — herói, vilão ou sobrevivente.
          </motion.p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
