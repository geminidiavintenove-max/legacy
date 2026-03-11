/**
 * AboutSection — Legacy Solutions
 * Design: Split layout with team photo, navy/gold accents
 */

import { Award, Heart, Target } from "lucide-react";

const TEAM_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663426218797/oHkLS4P6mPAtoqrVviuXjo/about-team-gf2EFhbLK3wQbosFqqGYY2.webp";

const values = [
  { icon: Award, title: "Excelência", desc: "Comprometidos com o melhor atendimento e as melhores condições" },
  { icon: Heart, title: "Transparência", desc: "Processos claros, sem taxas ocultas ou cobranças antecipadas" },
  { icon: Target, title: "Resultado", desc: "Focados em encontrar a melhor solução para cada cliente" },
];

export default function AboutSection() {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <div className="animate-fade-up relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={TEAM_IMG}
                alt="Equipe Legacy Solutions"
                className="w-full h-[480px] object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.20_0.06_255/0.5)] to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                  <p
                    className="text-[oklch(0.20_0.06_255)] font-bold text-lg"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Nossa Equipe Especializada
                  </p>
                  <p
                    className="text-[oklch(0.52_0.02_255)] text-sm"
                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    Profissionais certificados e dedicados ao seu crédito
                  </p>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-[oklch(0.72_0.12_75)] rounded-2xl p-5 shadow-xl">
              <div
                className="text-3xl font-bold text-[oklch(0.15_0.02_255)]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                5+
              </div>
              <div
                className="text-[oklch(0.15_0.02_255)] text-xs font-semibold uppercase tracking-wide"
                style={{ fontFamily: "'Source Sans 3', sans-serif" }}
              >
                Anos de<br/>Experiência
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="animate-fade-up">
            <p
              className="text-[oklch(0.72_0.12_75)] text-sm font-bold uppercase tracking-widest mb-3"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Quem Somos
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[oklch(0.20_0.06_255)] mb-6 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              A Assessoria de Crédito que{" "}
              <span className="text-[oklch(0.72_0.12_75)] italic">Você Pode Confiar</span>
            </h2>
            <div className="gold-line mb-6" />

            <p
              className="text-[oklch(0.45_0.02_255)] text-lg leading-relaxed mb-6"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              A Legacy Solutions é uma assessoria especializada em Crédito Consignado,
              atuando em todo o Brasil com foco em oferecer as melhores condições para
              aposentados, pensionistas e servidores públicos.
            </p>

            <p
              className="text-[oklch(0.45_0.02_255)] leading-relaxed mb-8"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Com sede em Arapongas/PR, nossa equipe de especialistas trabalha com os
              maiores bancos do país para garantir aprovação rápida, taxas competitivas
              e um processo 100% seguro e transparente.
            </p>

            <div className="space-y-4 mb-8">
              {values.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4 p-4 rounded-xl bg-[oklch(0.97_0.003_255)] hover:bg-[oklch(0.95_0.005_255)] transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-[oklch(0.72_0.12_75/0.15)] flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-[oklch(0.72_0.12_75)]" />
                  </div>
                  <div>
                    <h4
                      className="font-bold text-[oklch(0.20_0.06_255)] mb-1"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {title}
                    </h4>
                    <p
                      className="text-[oklch(0.52_0.02_255)] text-sm"
                      style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                    >
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl border border-[oklch(0.72_0.12_75/0.3)] bg-[oklch(0.72_0.12_75/0.05)]">
              <div className="w-12 h-12 rounded-full bg-[oklch(0.72_0.12_75)] flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="oklch(0.15 0.02 255)" strokeWidth="2.5">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <div>
                <p
                  className="font-bold text-[oklch(0.20_0.06_255)] text-sm"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  Regulamentado pelo Banco Central do Brasil
                </p>
                <p
                  className="text-[oklch(0.52_0.02_255)] text-xs"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  Operamos em conformidade com todas as normas do BACEN
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
