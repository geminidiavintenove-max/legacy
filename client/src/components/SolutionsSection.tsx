/**
 * SolutionsSection — Legacy Solutions
 * Design: Light gray background, 3 solution cards with hover effects
 */

import { Landmark, UserCheck, Briefcase, ArrowRight } from "lucide-react";

const solutions = [
  {
    icon: Landmark,
    title: "Crédito Consignado",
    subtitle: "O crédito mais barato do Brasil",
    description:
      "Parcelas fixas descontadas diretamente do benefício ou folha de pagamento. Taxas a partir de 1,66% ao mês, muito abaixo do mercado.",
    features: ["Taxas a partir de 1,66% a.m.", "Prazo de até 84 meses", "Sem consulta SPC/Serasa"],
    cta: "Solicitar Crédito Consignado",
    highlight: false,
  },
  {
    icon: UserCheck,
    title: "Consignado INSS",
    subtitle: "Exclusivo para aposentados e pensionistas",
    description:
      "Condições exclusivas para aposentados e pensionistas do INSS com os maiores prazos para pagamento e as menores taxas disponíveis.",
    features: ["Até 84 parcelas mensais", "Aprovação em até 24h", "Processo 100% digital"],
    cta: "Simular Consignado INSS",
    highlight: true,
  },
  {
    icon: Briefcase,
    title: "Crédito SIAPE",
    subtitle: "Para servidores públicos federais",
    description:
      "Linhas de crédito especiais estruturadas para Servidores Públicos Federais com aprovação imediata e as melhores condições do mercado.",
    features: ["Aprovação imediata", "Taxas especiais SIAPE", "Contrato digital seguro"],
    cta: "Solicitar Crédito SIAPE",
    highlight: false,
  },
];

export default function SolutionsSection() {
  return (
    <section className="py-20 bg-[oklch(0.97_0.003_255)]">
      <div className="container">
        <div className="text-center mb-16 animate-fade-up">
          <p
            className="text-[oklch(0.72_0.12_75)] text-sm font-bold uppercase tracking-widest mb-3"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Nossos Produtos
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[oklch(0.20_0.06_255)] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Nossas Soluções de Crédito
          </h2>
          <p
            className="text-[oklch(0.52_0.02_255)] text-lg max-w-2xl mx-auto"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            O crédito ideal para a sua necessidade, com as melhores condições do mercado
          </p>
          <div className="gold-line mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((sol, index) => {
            const Icon = sol.icon;
            return (
              <div
                key={sol.title}
                className={`animate-fade-up rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 ${
                  sol.highlight
                    ? "bg-[oklch(0.20_0.06_255)] shadow-2xl shadow-[oklch(0.20_0.06_255/0.3)] scale-105"
                    : "bg-white shadow-lg card-hover"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {sol.highlight && (
                  <div
                    className="bg-[oklch(0.72_0.12_75)] text-[oklch(0.15_0.02_255)] text-center py-2 text-xs font-bold uppercase tracking-widest"
                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    ★ Mais Popular
                  </div>
                )}

                <div className="p-8">
                  <div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                      sol.highlight
                        ? "bg-[oklch(0.72_0.12_75/0.2)]"
                        : "bg-[oklch(0.20_0.06_255/0.08)]"
                    }`}
                  >
                    <Icon
                      size={26}
                      className={sol.highlight ? "text-[oklch(0.72_0.12_75)]" : "text-[oklch(0.20_0.06_255)]"}
                    />
                  </div>

                  <p
                    className={`text-xs font-bold uppercase tracking-widest mb-2 ${
                      sol.highlight ? "text-[oklch(0.72_0.12_75)]" : "text-[oklch(0.72_0.12_75)]"
                    }`}
                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    {sol.subtitle}
                  </p>

                  <h3
                    className={`text-2xl font-bold mb-4 ${
                      sol.highlight ? "text-white" : "text-[oklch(0.20_0.06_255)]"
                    }`}
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {sol.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      sol.highlight ? "text-white/70" : "text-[oklch(0.45_0.02_255)]"
                    }`}
                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    {sol.description}
                  </p>

                  <ul className="space-y-2 mb-8">
                    {sol.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-center gap-2 text-sm ${
                          sol.highlight ? "text-white/80" : "text-[oklch(0.35_0.02_255)]"
                        }`}
                        style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[oklch(0.72_0.12_75)] flex-shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="https://wa.me/554392001-8318"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-sm uppercase tracking-wide transition-all duration-300 ${
                      sol.highlight
                        ? "btn-gold"
                        : "border-2 border-[oklch(0.20_0.06_255)] text-[oklch(0.20_0.06_255)] hover:bg-[oklch(0.20_0.06_255)] hover:text-white"
                    }`}
                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    {sol.cta}
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
