/**
 * ProcessSection — Legacy Solutions
 * Design: White background, 3-step process with images and gold accents
 */

const STEP1_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663426218797/oHkLS4P6mPAtoqrVviuXjo/step1-analysis-fVbAEC94n344pag3xm75Hh.webp";
const STEP2_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663426218797/oHkLS4P6mPAtoqrVviuXjo/step2-approval-D9oNrkby84nNKiqjY7moti.webp";
const STEP3_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663426218797/oHkLS4P6mPAtoqrVviuXjo/step3-money-ahZopukxfYVR7gWfnbqVkg.webp";

const steps = [
  {
    number: "01",
    title: "Análise Gratuita",
    description:
      "Fale conosco pelo WhatsApp. Nossa equipe especializada fará uma análise rápida do seu perfil e margem disponível, sem compromisso e sem custo algum.",
    image: STEP1_IMG,
    alt: "Consultor ao telefone",
  },
  {
    number: "02",
    title: "Aprovação Online",
    description:
      "Apresentamos as melhores propostas dos bancos parceiros. Se concordar, envie os documentos e assine o contrato digitalmente de forma 100% segura.",
    image: STEP2_IMG,
    alt: "Assinatura digital de contrato",
  },
  {
    number: "03",
    title: "Dinheiro na Conta",
    description:
      "Após a averbação bancária, o dinheiro é transferido diretamente para a sua conta. Rápido, fácil e sem burocracia. Em até 24 horas úteis.",
    image: STEP3_IMG,
    alt: "Casal feliz com dinheiro",
  },
];

export default function ProcessSection() {
  return (
    <section id="processo" className="py-20 bg-white">
      <div className="container">
        <div className="text-center mb-16 animate-fade-up">
          <p
            className="text-[oklch(0.72_0.12_75)] text-sm font-bold uppercase tracking-widest mb-3"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Como Funciona
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[oklch(0.20_0.06_255)] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Processo Simples e Seguro
          </h2>
          <p
            className="text-[oklch(0.52_0.02_255)] text-lg max-w-2xl mx-auto"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Dinheiro na sua conta em apenas 3 passos fáceis
          </p>
          <div className="gold-line mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="animate-fade-up group"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative overflow-hidden rounded-2xl mb-6 shadow-lg">
                <img
                  src={step.image}
                  alt={step.alt}
                  className="w-full h-56 object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <div
                    className="w-12 h-12 rounded-full bg-[oklch(0.72_0.12_75)] flex items-center justify-center shadow-lg"
                  >
                    <span
                      className="text-[oklch(0.15_0.02_255)] font-bold text-lg"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {step.number}
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-2">
                <h3
                  className="text-xl font-bold text-[oklch(0.20_0.06_255)] mb-3"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-[oklch(0.45_0.02_255)] leading-relaxed"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  {step.description}
                </p>
              </div>

              {/* Connector arrow (not on last item) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-28 -right-6 z-10">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="oklch(0.72 0.12 75)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-up">
          <a
            href="https://wa.me/554392001-8318"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 btn-gold px-10 py-4 rounded-xl text-base font-bold tracking-wide uppercase"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Iniciar Minha Simulação
          </a>
        </div>
      </div>
    </section>
  );
}
