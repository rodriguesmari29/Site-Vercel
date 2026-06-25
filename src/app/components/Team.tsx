import { motion } from "motion/react";

const team = [
  {
    name: "ArielZ",
    role: "Fundador",
    roleTag: "FOUNDER",
    desc: "Criador do universo Borderland in Madness. Responsável pela visão, lore e direção criativa do servidor.",
    initials: "AZ",
    color: "#00AEEF",
    level: "LVL 99",
    online: true,
  },
  {
    name: "NovaxKira",
    role: "Administrador",
    roleTag: "ADMIN",
    desc: "Responsável pela infraestrutura técnica, plugins e balanceamento do servidor. 3 anos de experiência.",
    initials: "NK",
    color: "#00D4FF",
    level: "LVL 87",
    online: true,
  },
  {
    name: "ShadowByte",
    role: "Administrador",
    roleTag: "ADMIN",
    desc: "Lidera os eventos especiais e cria os roteiros narrativos que moldam a história do servidor.",
    initials: "SB",
    color: "#0099CC",
    level: "LVL 82",
    online: false,
  },
  {
    name: "Vyr4x",
    role: "Moderador",
    roleTag: "MOD",
    desc: "Garante um ambiente saudável e moderado. Sempre disponível para resolver conflitos e ajudar novatos.",
    initials: "VX",
    color: "#006699",
    level: "LVL 74",
    online: true,
  },
  {
    name: "CipherM",
    role: "Moderador",
    roleTag: "MOD",
    desc: "Especialista em desenvolvimento de personagens. Auxilia novos jogadores com a criação de suas fichas de RP.",
    initials: "CM",
    color: "#005577",
    level: "LVL 71",
    online: true,
  },
  {
    name: "QuantumR",
    role: "Moderador",
    roleTag: "MOD",
    desc: "Responsável pela economia in-game, equilíbrio de mercado e controle de inflação no servidor.",
    initials: "QR",
    color: "#004466",
    level: "LVL 68",
    online: false,
  },
];

const roleOrder = ["FOUNDER", "ADMIN", "MOD"] as const;
const roleColors = { FOUNDER: "#00AEEF", ADMIN: "#0099CC", MOD: "#006699" };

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

function TeamCard({
  member, index,
}: {
  member: (typeof team)[0]; index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative p-6 group"
      style={{
        background: "rgba(13,21,32,0.85)",
        border: "1px solid rgba(0,174,239,0.15)",
        borderRadius: "4px",
        backdropFilter: "blur(8px)",
        transition: "all 0.3s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = `${member.color}66`;
        (e.currentTarget as HTMLElement).style.boxShadow = `0 0 30px ${member.color}22`;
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
        className="absolute top-0 left-0 w-4 h-4"
        style={{ borderTop: `1px solid ${member.color}`, borderLeft: `1px solid ${member.color}` }}
      />

      {/* Header */}
      <div className="flex items-center gap-4 mb-4">
        {/* Avatar */}
        <div
          className="relative w-14 h-14 flex items-center justify-center flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${member.color}22, ${member.color}44)`,
            border: `1px solid ${member.color}66`,
            borderRadius: "4px",
            boxShadow: `0 0 16px ${member.color}33`,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "16px",
              color: member.color,
            }}
          >
            {member.initials}
          </span>
          {/* Online indicator */}
          <div
            className="absolute -top-1 -right-1 w-3 h-3 rounded-full"
            style={{
              background: member.online ? "#00FF88" : "#555",
              boxShadow: member.online ? "0 0 6px #00FF88" : "none",
              border: "1px solid #0A0A0A",
            }}
          />
        </div>

        <div>
          <div className="flex items-center gap-2 mb-1">
            <span
              className="px-2 py-0.5"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "9px",
                background: `${member.color}22`,
                color: member.color,
                border: `1px solid ${member.color}44`,
                borderRadius: "2px",
                letterSpacing: "0.1em",
              }}
            >
              {member.roleTag}
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "9px",
                color: "rgba(0,174,239,0.5)",
                letterSpacing: "0.08em",
              }}
            >
              {member.level}
            </span>
          </div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "16px",
              fontWeight: 700,
              color: "#FFFFFF",
              letterSpacing: "0.04em",
            }}
          >
            {member.name}
          </div>
          <div
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "12px",
              color: "#6B8FA3",
            }}
          >
            {member.role}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div
        className="mb-4"
        style={{ height: "1px", background: `linear-gradient(90deg, ${member.color}44, transparent)` }}
      />

      {/* Desc */}
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "12px",
          color: "#6B8FA3",
          lineHeight: 1.7,
        }}
      >
        {member.desc}
      </p>

      {/* Status */}
      <div className="mt-4 flex items-center gap-2">
        <div
          className="w-1.5 h-1.5 rounded-full"
          style={{
            background: member.online ? "#00FF88" : "#555",
            boxShadow: member.online ? "0 0 6px #00FF88" : "none",
          }}
        />
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            color: member.online ? "#00FF88" : "#555",
            letterSpacing: "0.08em",
          }}
        >
          {member.online ? "ONLINE" : "OFFLINE"}
        </span>
      </div>
    </motion.div>
  );
}

export function Team() {
  return (
    <section
      id="team"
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
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel>EQUIPE · 005</SectionLabel>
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
            OS{" "}
            <span style={{ color: "#00AEEF", textShadow: "0 0 20px rgba(0,174,239,0.5)" }}>
              GUARDIÕES
            </span>{" "}
            DO SERVIDOR
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {team.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
