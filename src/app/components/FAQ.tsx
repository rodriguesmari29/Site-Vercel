import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Como entrar no servidor?",
    a: "Abra o Minecraft Java Edition, vá em Multiplayer, clique em 'Add Server' e insira o IP: play.borderlandmadness.com. Após conectar, leia as regras e inicie seu personagem com /start. Nossa equipe de boas-vindas estará disponível para auxiliar novos jogadores.",
  },
  {
    q: "Preciso de Minecraft Original?",
    a: "Sim, o servidor funciona exclusivamente com contas oficiais do Minecraft Java Edition. Recomendamos a versão 1.20.x para melhor compatibilidade com nossos plugins. Não suportamos versões crackeadas para garantir a segurança e integridade da comunidade.",
  },
  {
    q: "Como funciona o sistema de Roleplay?",
    a: "Ao entrar, você cria uma ficha de personagem com nome, história e facção. Todas as interações devem ser feitas no personagem usando /rp ou /me. Existem regras claras de RP que garantem a imersão. Nossa equipe de moderação aplica o lore e resolve conflitos narrativos.",
  },
  {
    q: "Como comprar VIP?",
    a: "Acesse a seção Loja VIP neste site, escolha o plano desejado e clique em 'Comprar Agora'. Os pagamentos são processados com segurança via Mercado Pago e PIX. Após a confirmação, os benefícios são aplicados automaticamente em até 5 minutos no servidor.",
  },
  {
    q: "Existem eventos especiais?",
    a: "Sim! Realizamos eventos semanais como batalhas de facções, missões narrativas especiais e torneios PvP. Mensalmente há o 'Grande Jogo' — nosso evento principal com recompensas exclusivas e revelações de lore. Acompanhe o Discord para não perder nenhum evento.",
  },
  {
    q: "Como criar ou entrar em uma facção?",
    a: "Jogadores com pelo menos 7 dias de servidor podem criar facções usando /facção criar [nome]. Para entrar em uma facção existente, fale diretamente com o líder in-game ou no Discord. Cada facção tem seu próprio território, política e objetivos narrativos.",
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

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{
        border: open ? "1px solid rgba(0,174,239,0.4)" : "1px solid rgba(0,174,239,0.15)",
        borderRadius: "4px",
        background: open ? "rgba(0,174,239,0.05)" : "rgba(13,21,32,0.8)",
        backdropFilter: "blur(8px)",
        transition: "all 0.3s ease",
        overflow: "hidden",
      }}
    >
      <button
        className="w-full flex items-center justify-between px-6 py-5 text-left"
        onClick={() => setOpen(!open)}
        style={{ cursor: "pointer" }}
      >
        <div className="flex items-center gap-4">
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              color: "rgba(0,174,239,0.6)",
              letterSpacing: "0.1em",
              flexShrink: 0,
            }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              fontWeight: 600,
              color: open ? "#FFFFFF" : "#C8DDE8",
              transition: "color 0.3s",
            }}
          >
            {q}
          </span>
        </div>
        <div
          className="flex-shrink-0 ml-4 w-7 h-7 flex items-center justify-center"
          style={{
            border: "1px solid rgba(0,174,239,0.3)",
            borderRadius: "2px",
            transition: "all 0.3s",
            background: open ? "rgba(0,174,239,0.2)" : "transparent",
          }}
        >
          <ChevronDown
            size={14}
            style={{
              color: "#00AEEF",
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.3s",
            }}
          />
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="px-6 pb-5"
              style={{ paddingLeft: "calc(1.5rem + 14px + 1rem)" }}
            >
              <div
                className="mb-2 h-px w-full"
                style={{ background: "linear-gradient(90deg, rgba(0,174,239,0.3), transparent)" }}
              />
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  color: "#6B8FA3",
                  lineHeight: 1.75,
                  paddingTop: "12px",
                }}
              >
                {a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQ() {
  return (
    <section
      id="faq"
      className="relative py-28 px-6"
      style={{ background: "#0A0A0A" }}
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(rgba(0,174,239,0.5) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel>FAQ · 006</SectionLabel>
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
            PERGUNTAS{" "}
            <span style={{ color: "#00AEEF", textShadow: "0 0 20px rgba(0,174,239,0.5)" }}>
              FREQUENTES
            </span>
          </motion.h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FAQItem key={faq.q} {...faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
