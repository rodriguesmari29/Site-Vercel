import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Inspirations } from "./components/Inspirations";
import { Shop } from "./components/Shop";
import { Gallery } from "./components/Gallery";
import { Team } from "./components/Team";
import { FAQ } from "./components/FAQ";
import { Community } from "./components/Community";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div
      style={{
        background: "#0A0A0A",
        minHeight: "100vh",
        overflowX: "hidden",
        scrollbarWidth: "thin",
        scrollbarColor: "rgba(0,174,239,0.3) transparent",
      }}
    >
      <Navbar />
      <Hero />
      <About />
      <Inspirations />
      <Shop />
      <Gallery />
      <Team />
      <FAQ />
      <Community />
      <Footer />

      <style>{`
        * {
          scrollbar-width: thin;
          scrollbar-color: rgba(0,174,239,0.3) transparent;
        }
        *::-webkit-scrollbar {
          width: 4px;
        }
        *::-webkit-scrollbar-track {
          background: transparent;
        }
        *::-webkit-scrollbar-thumb {
          background: rgba(0,174,239,0.3);
          border-radius: 2px;
        }
        *::-webkit-scrollbar-thumb:hover {
          background: rgba(0,174,239,0.6);
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}
