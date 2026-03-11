/**
 * TestimonialsSection — Legacy Solutions
 * Design: Navy background, gold stars, elegant testimonial cards
 */

import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Maria Silva",
    role: "Aposentada INSS",
    initials: "MS",
    color: "oklch(0.60 0.15 30)",
    text: "Atendimento excelente e muito rápido. Eu estava precisando do dinheiro com urgência e em menos de 24 horas já estava na minha conta. Recomendo muito a Legacy Solutions!",
    stars: 5,
  },
  {
    name: "Carlos Roberto",
    role: "Servidor SIAPE",
    initials: "CR",
    color: "oklch(0.45 0.12 255)",
    text: "Fiz tudo pelo WhatsApp de forma muito segura. Fiquei com receio no início, mas a equipe foi super transparente e me mostrou o contrato antes de tudo. Processo impecável.",
    stars: 5,
  },
  {
    name: "Ana Fernandes",
    role: "Pensionista INSS",
    initials: "AF",
    color: "oklch(0.50 0.15 150)",
    text: "Consegui a melhor taxa do mercado com eles. Pesquisei em vários lugares, mas a Legacy Solutions foi a única que cobriu as ofertas. Nota 10! Equipe muito profissional.",
    stars: 5,
  },
  {
    name: "José Oliveira",
    role: "Aposentado INSS",
    initials: "JO",
    color: "oklch(0.55 0.14 70)",
    text: "Já fiz três contratos com a Legacy Solutions e sempre fui muito bem atendido. Eles realmente se preocupam em encontrar a melhor solução para cada cliente.",
    stars: 5,
  },
  {
    name: "Rosana Mendes",
    role: "Servidora Municipal",
    initials: "RM",
    color: "oklch(0.50 0.18 320)",
    text: "Processo 100% online e muito simples. Nunca precisei sair de casa. O dinheiro caiu na conta em menos de 24 horas. Equipe super atenciosa e profissional.",
    stars: 5,
  },
  {
    name: "Paulo Santos",
    role: "Servidor Federal",
    initials: "PS",
    color: "oklch(0.45 0.10 200)",
    text: "Excelente assessoria! Me ajudaram a conseguir uma taxa muito melhor do que eu tinha encontrado sozinho. Processo rápido e sem complicação. Recomendo a todos.",
    stars: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="depoimentos"
      className="py-20"
      style={{ background: "oklch(0.97 0.003 255)" }}
    >
      <div className="container">
        <div className="text-center mb-16 animate-fade-up">
          <p
            className="text-[oklch(0.72_0.12_75)] text-sm font-bold uppercase tracking-widest mb-3"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Depoimentos
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[oklch(0.20_0.06_255)] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            O que Nossos{" "}
            <span className="text-[oklch(0.72_0.12_75)] italic">Clientes Dizem</span>
          </h2>
          <p
            className="text-[oklch(0.52_0.02_255)] text-lg max-w-2xl mx-auto"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Mais de 5.000 clientes satisfeitos em todo o Brasil
          </p>
          <div className="gold-line mx-auto mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <div
              key={t.name}
              className="animate-fade-up bg-white rounded-2xl p-7 shadow-sm card-hover"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              {/* Quote icon */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-1">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} size={16} className="text-[oklch(0.72_0.12_75)] fill-[oklch(0.72_0.12_75)]" />
                  ))}
                </div>
                <Quote size={28} className="text-[oklch(0.72_0.12_75/0.3)]" />
              </div>

              <p
                className="text-[oklch(0.35_0.02_255)] leading-relaxed mb-6 text-sm"
                style={{ fontFamily: "'Source Sans 3', sans-serif" }}
              >
                "{t.text}"
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-[oklch(0.92_0.004_255)]">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ backgroundColor: t.color, fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  {t.initials}
                </div>
                <div>
                  <p
                    className="font-bold text-[oklch(0.20_0.06_255)] text-sm"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-[oklch(0.52_0.02_255)] text-xs"
                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex flex-wrap justify-center items-center gap-8 animate-fade-up">
          <div className="flex items-center gap-2 text-[oklch(0.52_0.02_255)]">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={18} className="text-[oklch(0.72_0.12_75)] fill-[oklch(0.72_0.12_75)]" />
              ))}
            </div>
            <span className="font-bold text-[oklch(0.20_0.06_255)]" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
              4.9/5.0
            </span>
            <span className="text-sm" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
              — Avaliação média dos clientes
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
