import { motion } from "motion/react";
import { Check, Crown, Package, Sword } from "lucide-react";

const vipPlans = [
  {
    icon: Crown,
    name: "VIP CARGO",
    price: "R$ 19,90",
    period: "/mês",
    highlight: false,
    tag: "POPULAR",
    benefits: [
      "Cargo exclusivo no servidor",
      "Cor personalizada no chat",
      "Destaque na lista de jogadores",
      "Prefixo VIP nos comandos",
      "Tag exclusiva no Discord",
      "Acesso a canais VIP",
    ],
  },
  {
    icon: Package,
    name: "VIP MOCHILA",
    price: "R$ 29,90",
    period: "/mês",
    highlight: true,
    tag: "RECOMENDADO",
    benefits: [
      "Tudo do VIP Cargo",
      "Kit inicial especial",
      "Itens exclusivos de início",
      "Recursos extras garantidos",
      "Mochila expandida (+27 slots)",
      "Reabastecimento mensal",
    ],
  },
  {
    icon: Sword,
    name: "VIP ARMA",
    price: "R$ 39,90",
    period: "/mês",
    highlight: false,
    tag: "PREMIUM",
    benefits: [
      "Tudo do VIP Mochila",
      "Arma com aparência exclusiva",
      "Nome customizado na arma",
      "Visual holográfico único",
      "Efeitos especiais ao atacar",
      "Upgrade mensal garantido",
    ],
  },
];

const extras = [
  { label: "Cosméticos Exclusivos", desc: "Skins e visuais únicos" },
  { label: "Tags Especiais", desc: "Destaque total no chat" },
  { label: "Emotes Personalizados", desc: "Expressões exclusivas" },
  { label: "Recompensas Mensais", desc: "Surpresas todo mês" },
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

function PlanCard({
  icon: Icon, name, price, period, benefits, highlight, tag, index,
}: (typeof vipPlans)[0] & { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="relative flex flex-col"
      style={{
        background: highlight
          ? "linear-gradient(135deg, rgba(0,174,239,0.1) 0%, rgba(13,21,32,0.95) 100%)"
          : "rgba(13,21,32,0.8)",
        border: highlight
          ? "1px solid rgba(0,174,239,0.6)"
          : "1px solid rgba(0,174,239,0.15)",
        borderRadius: "4px",
        backdropFilter: "blur(8px)",
        boxShadow: highlight ? "0 0 40px rgba(0,174,239,0.2)" : "none",
        transition: "all 0.3s ease",
      }}
      onMouseEnter={(e) => {
        if (!highlight) {
          (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,174,239,0.4)";
          (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(0,174,239,0.1)";
        }
        (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        if (!highlight) {
          (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,174,239,0.15)";
          (e.currentTarget as HTMLElement).style.boxShadow = "none";
        }
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
      }}
    >
      {/* Tag badge */}
      {tag && (
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-xs"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "9px",
            background: highlight ? "#00AEEF" : "rgba(0,174,239,0.2)",
            color: highlight ? "#0A0A0A" : "#00AEEF",
            borderRadius: "2px",
            letterSpacing: "0.1em",
            border: highlight ? "none" : "1px solid rgba(0,174,239,0.4)",
            whiteSpace: "nowrap",
          }}
        >
          {tag}
        </div>
      )}

      {/* Corner accents for highlighted card */}
      {highlight && (
        <>
          <div className="absolute top-0 left-0 w-5 h-5" style={{ borderTop: "2px solid #00AEEF", borderLeft: "2px solid #00AEEF" }} />
          <div className="absolute top-0 right-0 w-5 h-5" style={{ borderTop: "2px solid #00AEEF", borderRight: "2px solid #00AEEF" }} />
          <div className="absolute bottom-0 left-0 w-5 h-5" style={{ borderBottom: "2px solid #00AEEF", borderLeft: "2px solid #00AEEF" }} />
          <div className="absolute bottom-0 right-0 w-5 h-5" style={{ borderBottom: "2px solid #00AEEF", borderRight: "2px solid #00AEEF" }} />
        </>
      )}

      <div className="p-8 flex flex-col flex-1">
        {/* Icon + Name */}
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-12 h-12 flex items-center justify-center"
            style={{
              background: highlight ? "rgba(0,174,239,0.2)" : "rgba(0,174,239,0.08)",
              border: "1px solid rgba(0,174,239,0.3)",
              borderRadius: "4px",
              boxShadow: highlight ? "0 0 16px rgba(0,174,239,0.4)" : "none",
            }}
          >
            <Icon size={22} style={{ color: "#00AEEF" }} />
          </div>
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "9px",
                color: "rgba(0,174,239,0.7)",
                letterSpacing: "0.15em",
              }}
            >
              PLANO
            </div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "14px",
                fontWeight: 700,
                color: "#FFFFFF",
                letterSpacing: "0.08em",
              }}
            >
              {name}
            </div>
          </div>
        </div>

        {/* Price */}
        <div className="mb-6 pb-6" style={{ borderBottom: "1px solid rgba(0,174,239,0.15)" }}>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "2.2rem",
              fontWeight: 800,
              color: highlight ? "#00AEEF" : "#FFFFFF",
              textShadow: highlight ? "0 0 16px rgba(0,174,239,0.5)" : "none",
            }}
          >
            {price}
          </span>
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              color: "#6B8FA3",
              marginLeft: "4px",
            }}
          >
            {period}
          </span>
        </div>

        {/* Benefits */}
        <ul className="flex flex-col gap-3 mb-8 flex-1">
          {benefits.map((b) => (
            <li key={b} className="flex items-start gap-3">
              <Check size={14} style={{ color: "#00AEEF", flexShrink: 0, marginTop: "2px" }} />
              <span style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "#9DCCDF" }}>
                {b}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          className="w-full py-3.5 text-sm transition-all duration-200"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "11px",
            letterSpacing: "0.12em",
            background: highlight ? "#00AEEF" : "transparent",
            color: highlight ? "#0A0A0A" : "#00AEEF",
            border: highlight ? "none" : "1px solid rgba(0,174,239,0.4)",
            borderRadius: "2px",
            cursor: "pointer",
            boxShadow: highlight ? "0 0 24px rgba(0,174,239,0.5)" : "none",
          }}
          onMouseEnter={(e) => {
            if (highlight) {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(0,174,239,0.8)";
            } else {
              (e.currentTarget as HTMLElement).style.background = "rgba(0,174,239,0.1)";
              (e.currentTarget as HTMLElement).style.borderColor = "#00AEEF";
            }
          }}
          onMouseLeave={(e) => {
            if (highlight) {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 24px rgba(0,174,239,0.5)";
            } else {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,174,239,0.4)";
            }
          }}
        >
          COMPRAR AGORA
        </button>
      </div>
    </motion.div>
  );
}

export function Shop() {
  return (
    <section
      id="shop"
      className="relative py-28 px-6"
      style={{
        background: "linear-gradient(180deg, #0A0A0A 0%, #050D14 50%, #0A0A0A 100%)",
      }}
    >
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
        {/* Header */}
        <div className="text-center mb-16">
          <SectionLabel>LOJA VIP · 003</SectionLabel>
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
            ELEVE SUA{" "}
            <span style={{ color: "#00AEEF", textShadow: "0 0 20px rgba(0,174,239,0.5)" }}>
              EXPERIÊNCIA
            </span>
          </motion.h2>
          <p style={{ fontFamily: "var(--font-body)", color: "#6B8FA3", fontSize: "14px", maxWidth: "480px", margin: "0 auto" }}>
            Desbloqueie vantagens exclusivas e destaque-se no universo Borderland. Suporte o servidor e receba benefícios premium.
          </p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {vipPlans.map((plan, i) => (
            <PlanCard key={plan.name} {...plan} index={i} />
          ))}
        </div>

        {/* Extras */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="p-8"
          style={{
            background: "rgba(13,21,32,0.6)",
            border: "1px solid rgba(0,174,239,0.15)",
            borderRadius: "4px",
            backdropFilter: "blur(8px)",
          }}
        >
          <div
            className="mb-6"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              color: "#00AEEF",
              letterSpacing: "0.15em",
            }}
          >
            // BENEFÍCIOS ADICIONAIS PARA TODOS OS VIPs
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {extras.map((e) => (
              <div key={e.label} className="flex items-start gap-3">
                <Check size={14} style={{ color: "#00AEEF", flexShrink: 0, marginTop: "2px" }} />
                <div>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "#FFFFFF", fontWeight: 600 }}>
                    {e.label}
                  </div>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "#6B8FA3" }}>
                    {e.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
