/**
 * HeroSection — Legacy Solutions
 * Design: Split layout, dark navy bg with hero image, gold CTA form
 */

import { useState } from "react";
import { CheckCircle, Clock, ShieldCheck, ChevronRight } from "lucide-react";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663426218797/oHkLS4P6mPAtoqrVviuXjo/hero-bg_a227a4af.jpg";

const WHATSAPP_URL = "https://wa.me/5543920018318";

export default function HeroSection() {
  const [valor, setValor] = useState(5000);
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [tel, setTel] = useState("");
  const [beneficio, setBeneficio] = useState("");

  const formatCurrency = (v: number) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 0 });

  const formatCPF = (v: string) => {
    const digits = v.replace(/\D/g, "").slice(0, 11);
    return digits
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  };

  const formatPhone = (v: string) => {
    const digits = v.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 10)
      return digits.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
    return digits.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Olá! Gostaria de simular um crédito consignado.\n\nNome: ${nome}\nCPF: ${cpf}\nTelefone: ${tel}\nVínculo: ${beneficio}\nValor desejado: ${formatCurrency(valor)}`
    );
    window.open(`${WHATSAPP_URL}?text=${msg}`, "_blank");
  };

  return (
    <section
      id="credito"
      className="relative min-h-screen flex items-center pt-20"
      style={{ background: "oklch(0.20 0.06 255)" }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={HERO_BG}
          alt="Casal aposentado feliz"
          className="w-full h-full object-cover object-center opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.20_0.06_255)] via-[oklch(0.20_0.06_255/0.85)] to-[oklch(0.20_0.06_255/0.5)]" />
      </div>

      <div className="container relative z-10 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div className="text-white">
            <div className="inline-flex items-center gap-2 bg-[oklch(0.72_0.12_75/0.15)] border border-[oklch(0.72_0.12_75/0.3)] rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-[oklch(0.72_0.12_75)] animate-pulse" />
              <span className="text-[oklch(0.72_0.12_75)] text-sm font-semibold tracking-wide" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                Assessoria Especializada em Crédito Consignado
              </span>
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Crédito Consignado{" "}
              <span className="text-[oklch(0.72_0.12_75)] italic">Rápido,</span>
              <br />
              Seguro e com as{" "}
              <span className="text-[oklch(0.72_0.12_75)]">Melhores Taxas</span>
            </h1>

            <p
              className="text-white/70 text-lg mb-8 leading-relaxed"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Para Aposentados, Pensionistas e Servidores Públicos. Dinheiro na
              conta em até 24 horas, sem burocracia e sem consulta ao SPC/Serasa.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              {[
                { icon: CheckCircle, text: "Aprovação em até 24h" },
                { icon: Clock, text: "Dinheiro na conta rápido" },
                { icon: ShieldCheck, text: "Sem consulta SPC/Serasa" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2">
                  <Icon size={18} className="text-[oklch(0.72_0.12_75)] flex-shrink-0" />
                  <span className="text-white/80 text-sm font-medium" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                    {text}
                  </span>
                </div>
              ))}
            </div>

            {/* Hero Image visible on mobile */}
            <div className="lg:hidden rounded-2xl overflow-hidden mb-8 shadow-2xl">
              <img src={HERO_BG} alt="Casal aposentado" className="w-full h-56 object-cover object-top" />
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#1da851] text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-base"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Falar no WhatsApp
            </a>
          </div>

          {/* Right: Simulation Form */}
          <div id="simulacao" className="bg-white rounded-2xl shadow-2xl p-8 border border-[oklch(0.90_0.005_255)]">
            <div className="mb-6">
              <h2
                className="text-2xl font-bold text-[oklch(0.20_0.06_255)] mb-1"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Simule seu Crédito
              </h2>
              <p className="text-[oklch(0.52_0.02_255)] text-sm" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                Simulação 100% gratuita e sem compromisso
              </p>
              <div className="gold-line mt-3" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Valor Slider */}
              <div>
                <label className="block text-sm font-semibold text-[oklch(0.20_0.06_255)] mb-2" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                  Quanto precisa?
                </label>
                <div className="text-3xl font-bold text-[oklch(0.72_0.12_75)] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {formatCurrency(valor)}
                </div>
                <input
                  type="range"
                  min={1000}
                  max={150000}
                  step={500}
                  value={valor}
                  onChange={(e) => setValor(Number(e.target.value))}
                  className="w-full"
                  style={{ accentColor: "oklch(0.72 0.12 75)" }}
                />
                <div className="flex justify-between text-xs text-[oklch(0.52_0.02_255)] mt-1" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                  <span>R$ 1.000</span>
                  <span>R$ 150.000</span>
                </div>
              </div>

              {/* Nome */}
              <div>
                <label className="block text-sm font-semibold text-[oklch(0.20_0.06_255)] mb-1.5" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                  Nome Completo
                </label>
                <input
                  type="text"
                  placeholder="Seu nome completo"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-[oklch(0.90_0.005_255)] focus:border-[oklch(0.72_0.12_75)] focus:ring-2 focus:ring-[oklch(0.72_0.12_75/0.2)] outline-none transition-all text-[oklch(0.20_0.06_255)] text-sm"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                />
              </div>

              {/* CPF */}
              <div>
                <label className="block text-sm font-semibold text-[oklch(0.20_0.06_255)] mb-1.5" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                  CPF
                </label>
                <input
                  type="tel"
                  placeholder="000.000.000-00"
                  value={cpf}
                  onChange={(e) => setCpf(formatCPF(e.target.value))}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-[oklch(0.90_0.005_255)] focus:border-[oklch(0.72_0.12_75)] focus:ring-2 focus:ring-[oklch(0.72_0.12_75/0.2)] outline-none transition-all text-[oklch(0.20_0.06_255)] text-sm"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                />
              </div>

              {/* Telefone */}
              <div>
                <label className="block text-sm font-semibold text-[oklch(0.20_0.06_255)] mb-1.5" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                  Celular / WhatsApp
                </label>
                <input
                  type="tel"
                  placeholder="(00) 00000-0000"
                  value={tel}
                  onChange={(e) => setTel(formatPhone(e.target.value))}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-[oklch(0.90_0.005_255)] focus:border-[oklch(0.72_0.12_75)] focus:ring-2 focus:ring-[oklch(0.72_0.12_75/0.2)] outline-none transition-all text-[oklch(0.20_0.06_255)] text-sm"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                />
              </div>

              {/* Vínculo */}
              <div>
                <label className="block text-sm font-semibold text-[oklch(0.20_0.06_255)] mb-1.5" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                  Vínculo / Ocupação
                </label>
                <select
                  value={beneficio}
                  onChange={(e) => setBeneficio(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-[oklch(0.90_0.005_255)] focus:border-[oklch(0.72_0.12_75)] focus:ring-2 focus:ring-[oklch(0.72_0.12_75/0.2)] outline-none transition-all text-[oklch(0.20_0.06_255)] text-sm bg-white"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  <option value="">Selecione seu vínculo</option>
                  <option value="Aposentado INSS">Aposentado INSS</option>
                  <option value="Pensionista INSS">Pensionista INSS</option>
                  <option value="Servidor Federal (SIAPE)">Servidor Federal (SIAPE)</option>
                  <option value="Servidor Municipal/Estadual">Servidor Municipal/Estadual</option>
                </select>
              </div>

              <button
                type="submit"
                className="btn-gold w-full py-4 rounded-xl text-base font-bold tracking-wide uppercase flex items-center justify-center gap-2"
                style={{ fontFamily: "'Source Sans 3', sans-serif" }}
              >
                Simular Agora
                <ChevronRight size={18} />
              </button>

              <p className="text-center text-xs text-[oklch(0.52_0.02_255)]" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                🔒 Seus dados estão protegidos e seguros
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
