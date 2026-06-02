import { ArrowRight, Headphones, Globe2, Wifi, Languages } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CTABanner from "../components/CTABanner";
import SEO from "../components/SEO";

export default function Home() {
  const navigate = useNavigate();
  const goContact = () => {
    navigate("/contato");
    window.scrollTo({ top: 0 });
  };

  return (
    <div>
      <SEO
        title="NOVA traduções - Empresa de Tradução Simultânea na Bahia"
        description="Empresa de tradução simultânea remota e presencial em Salvador, Bahia. Equipamento digital, diversos idiomas, +15 anos de experiência."
        path="/"
      />
      {/* ── Hero ── */}
      <section
        className="relative flex items-start overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg, #fdf6e3 0%, #fffaf2 40%, #ffffff 100%)",
        }}
      >
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at top right, rgba(245,166,35,0.18) 0%, transparent 65%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, transparent, rgba(253,246,227,0.9))",
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 lg:px-28 pt-16 pb-20 grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left */}
          <div className="order-2 lg:order-1">
            <h1 className="font-display text-3xl lg:text-4xl font-bold leading-[1.2] text-gray-900 mb-6">
              Empresa de
              <br />
              Tradução
              <br />
              Simultânea
            </h1>

            <ul className="space-y-3 mb-10">
              {[
                { icon: Headphones, text: "Tradução Simultânea na Bahia" },
                { icon: Globe2, text: "Tradução Simultânea em Salvador" },
                { icon: Wifi, text: "Equipamento Digital" },
                { icon: Languages, text: "Diversos Idiomas" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-50 border border-amber-100 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-amber-500" />
                  </div>
                  <span className="text-gray-700 font-medium text-lg">
                    {text}
                  </span>
                </li>
              ))}
            </ul>

            <button
              onClick={goContact}
              className="group inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-400 text-black font-bold px-6 md:px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-amber-300/40 hover:-translate-y-0.5 text-sm md:text-base w-full sm:w-auto justify-center sm:justify-start"
            >
              Entre em Contato Conosco
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Right image */}
          <div className="relative order-1 lg:order-2">
            <div className="relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-xl shadow-gray-200 border border-gray-100">
              <img
                src="/img/novatraducoesbanner.webp"
                alt="Equipamento de tradução simultânea"
                className="w-full h-52 sm:h-72 lg:h-[500px] object-cover"
                onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1573164574572-cb89e39749b4?w=700&q=80";
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.2) 0%, transparent 55%)",
                }}
              />
            </div>
            <div className="hidden lg:block absolute -bottom-5 -left-5 bg-amber-500 rounded-2xl px-5 py-4 shadow-lg animate-float">
              <div className="text-black font-bold text-2xl leading-none">
              10+
              </div>
              <div className="text-black/70 text-sm font-medium mt-0.5">
                Anos de Experiência
              </div>
            </div>
            <div className="hidden lg:block absolute -top-3 -right-3 w-16 h-16 rounded-2xl border-4 border-amber-200 opacity-50 pointer-events-none" />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gray-100" />
      </section>

      {/* ── RSI Section ── */}
      <section className="bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 pt-12 pb-0">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img
                src="/img/traducaosimultanea.webp"
                alt="Tradução Simultânea Remota"
                className="w-full h-72 object-cover"
                onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=700&q=80";
                }}
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-gray-500 text-lg mb-2 block">
                Remote Simultaneous Interpretation (RSI)
              </span>
              <h2 className="font-display text-3xl font-bold text-gray-900 mb-3">
                Tradução Simultânea Remota (TSR)
              </h2>
              <p className="text-gray-500 text-lg mb-6">
                Eventos Internacionais em Videoconferência
              </p>
              <ul className="space-y-3">
                {[
                  "Tradução simultânea remota em congressos e eventos virtuais",
                  "Empresa de tradução simultânea para eventos online",
                  "Profissionais experientes e atenciosos",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-gray-600 text-base"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}

      <section className="py-12 px-6 max-w-7xl mx-auto">
        <CTABanner keywords="EMPRESA DE TRADUÇÃO SIMULTÂNEA · TRADUÇÃO SIMULTÂNEA NA BAHIA · TRADUÇÃO SIMULTÂNEA EM SALVADOR" />
      </section>
    </div>
  );
}
