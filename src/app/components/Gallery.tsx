import { motion } from "motion/react";
import { useState } from "react";
import { X } from "lucide-react";

const GALLERY_PHOTOS = [
  {
    src: "https://images.unsplash.com/photo-1653142267767-a66c7cf17bc1?w=800&h=600&fit=crop&auto=format",
    alt: "Cidade neon à noite — Base principal da Facção Alpha",
    label: "BASE ALPHA",
  },
  {
    src: "https://images.unsplash.com/photo-1573767291321-c0af2eaf5266?w=800&h=800&fit=crop&auto=format",
    alt: "Vista aérea de cidade — Território controlado",
    label: "TERRITÓRIO",
  },
  {
    src: "https://images.unsplash.com/photo-1651505942687-efc26cb528ba?w=800&h=500&fit=crop&auto=format",
    alt: "Interface holográfica — Sistema de missões",
    label: "HUD SISTEMA",
  },
  {
    src: "https://images.unsplash.com/photo-1720962158937-7ea890052166?w=800&h=550&fit=crop&auto=format",
    alt: "Painel de controle — Centro de operações",
    label: "OPERAÇÕES",
  },
  {
    src: "https://images.unsplash.com/photo-1727812518460-c6e23605e76e?w=800&h=1000&fit=crop&auto=format",
    alt: "Edifício iluminado à noite — Sede da Facção Elite",
    label: "SEDE ELITE",
  },
  {
    src: "https://images.unsplash.com/photo-1727534949079-3e08e7aa5fc0?w=800&h=900&fit=crop&auto=format",
    alt: "Sobrevivente na cidade à noite — Evento mensal",
    label: "EVENTO MENSAL",
  },
  {
    src: "https://images.unsplash.com/photo-1675551366434-327dd8eb4ff0?w=800&h=700&fit=crop&auto=format",
    alt: "Mão com brilho — Poder especial VIP",
    label: "PODER VIP",
  },
  {
    src: "https://images.unsplash.com/photo-1727812518524-0129a7af817e?w=800&h=1000&fit=crop&auto=format",
    alt: "Arranha-céus à noite — Mapa central do servidor",
    label: "MAPA CENTRAL",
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

export function Gallery() {
  const [selected, setSelected] = useState<(typeof GALLERY_PHOTOS)[0] | null>(null);

  return (
    <section
      id="gallery"
      className="relative py-28 px-6"
      style={{ background: "#0A0A0A" }}
    >
      <div
        className="absolute inset-0 opacity-4"
        style={{
          backgroundImage: "radial-gradient(rgba(0,174,239,0.4) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel>GALERIA · 004</SectionLabel>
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
            O MUNDO DE{" "}
            <span style={{ color: "#00AEEF", textShadow: "0 0 20px rgba(0,174,239,0.5)" }}>
              BORDERLAND
            </span>
          </motion.h2>
        </div>

        {/* Masonry-style grid */}
        <div
          className="grid gap-3"
          style={{
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          }}
        >
          {GALLERY_PHOTOS.map((photo, i) => (
            <motion.div
              key={photo.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="relative overflow-hidden cursor-pointer group"
              style={{
                borderRadius: "4px",
                border: "1px solid rgba(0,174,239,0.1)",
                background: "#0D1520",
                aspectRatio: i % 3 === 0 ? "4/3" : i % 5 === 0 ? "3/4" : "1/1",
              }}
              onClick={() => setSelected(photo)}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                style={{ filter: "brightness(0.8)" }}
              />
              {/* Hover overlay */}
              <div
                className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)",
                }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: "#00AEEF", boxShadow: "0 0 6px #00AEEF" }}
                  />
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "10px",
                      color: "#00AEEF",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {photo.label}
                  </span>
                </div>
              </div>
              {/* Neon border on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ border: "1px solid rgba(0,174,239,0.5)" }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(8px)" }}
          onClick={() => setSelected(null)}
        >
          <button
            className="absolute top-6 right-6 text-white p-2"
            style={{ border: "1px solid rgba(0,174,239,0.4)", borderRadius: "2px", background: "rgba(0,174,239,0.1)" }}
            onClick={() => setSelected(null)}
          >
            <X size={20} />
          </button>
          <div
            className="relative max-w-4xl w-full"
            style={{ border: "1px solid rgba(0,174,239,0.4)", borderRadius: "4px", overflow: "hidden" }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={selected.src.replace("w=800", "w=1200")} alt={selected.alt} className="w-full" />
            <div
              className="px-6 py-4"
              style={{ background: "rgba(13,21,32,0.95)" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "10px",
                  color: "#00AEEF",
                  letterSpacing: "0.12em",
                }}
              >
                [{selected.label}]
              </span>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "#9DCCDF", marginTop: "4px" }}>
                {selected.alt}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
