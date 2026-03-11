/**
 * AdvantagesSection — Legacy Solutions
 * Design: Navy background, gold icon cards
 */

import { TrendingDown, Zap, ShieldOff, Lock } from "lucide-react";

const advantages = [
  {
    icon: TrendingDown,
    title: "Taxas Imbatíveis",
    description:
      "Trabalhamos com os maiores bancos do Brasil para garantir as melhores taxas do mercado. Você economiza mais a cada parcela.",
  },
  {
    icon: Zap,
    title: "Agilidade 100% Online",
    description:
      "Contratação digital rápida e segura, sem precisar sair do conforto da sua casa. Tudo pelo celular ou computador.",
  },
  {
    icon: ShieldOff,
    title: "Sem Consulta ao SPC",
    description:
      "Crédito disponível mesmo para quem possui restrições no CPF (SPC/Serasa). A garantia é o próprio benefício.",
  },
  {
    icon: Lock,
    title: "Segurança Bancária",
    description:
      "Processos transparentes e regulamentados pelo Banco Central do Brasil. Sua segurança é nossa prioridade.",
  },
];

export default function AdvantagesSection() {
  return (
    <section
      id="vantagens"
      className="py-20"
      style={{ background: "oklch(0.20 0.06 255)" }}
    >
      <div className="container">
        <div className="text-center mb-16 animate-fade-up">
          <p
            className="text-[oklch(0.72_0.12_75)] text-sm font-bold uppercase tracking-widest mb-3"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Por que nos escolher
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Vantagens{" "}
            <span className="text-[oklch(0.72_0.12_75)] italic">Legacy Solutions</span>
          </h2>
          <p
            className="text-white/60 text-lg max-w-2xl mx-auto"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Por que milhares de clientes escolhem a nossa assessoria especializada
          </p>
          <div className="gold-line mx-auto mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((adv, index) => {
            const Icon = adv.icon;
            return (
              <div
                key={adv.title}
                className="animate-fade-up group p-8 rounded-2xl border border-white/10 hover:border-[oklch(0.72_0.12_75/0.4)] bg-white/5 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-[oklch(0.72_0.12_75/0.15)] flex items-center justify-center mb-6 group-hover:bg-[oklch(0.72_0.12_75/0.25)] transition-colors">
                  <Icon size={26} className="text-[oklch(0.72_0.12_75)]" />
                </div>
                <h3
                  className="text-xl font-bold text-white mb-3"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {adv.title}
                </h3>
                <p
                  className="text-white/60 leading-relaxed text-sm"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  {adv.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
