/**
 * FaqSection — Legacy Solutions
 * Design: White background, accordion FAQ with gold accents
 */

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Estou negativado (SPC/Serasa), posso fazer o empréstimo?",
    answer:
      "Sim! Para o Crédito Consignado não é feita consulta ao SPC ou Serasa. A garantia de pagamento é o próprio benefício ou salário, que é descontado diretamente na fonte. Por isso, mesmo com restrições no CPF, você pode ser aprovado.",
  },
  {
    question: "Como assino o contrato? É seguro?",
    answer:
      "O processo é 100% digital e seguro. O banco envia um link oficial por SMS ou WhatsApp para você validar seus dados e assinar através do celular (com selfie e foto do documento), com criptografia bancária de nível máximo. É regulamentado pelo Banco Central.",
  },
  {
    question: "Quanto tempo demora para o dinheiro cair na conta?",
    answer:
      "Geralmente, após a assinatura do contrato e a averbação (aprovação) pelo órgão responsável, o dinheiro é creditado na sua conta em até 24 horas úteis. Em muitos casos, pode ser ainda mais rápido.",
  },
  {
    question: "Vocês cobram alguma taxa antecipada?",
    answer:
      "NÃO! É estritamente proibida a cobrança de qualquer valor antecipado para liberação de crédito. Nós recebemos nossa comissão diretamente dos bancos parceiros, após a aprovação e liberação do seu crédito. Desconfie de qualquer empresa que peça pagamento antecipado.",
  },
  {
    question: "Quais documentos são necessários?",
    answer:
      "Geralmente são necessários: RG ou CNH (documento de identidade com foto), CPF, comprovante de residência recente e extrato do benefício (INSS) ou contracheque (servidores). Nossa equipe orientará sobre os documentos específicos para cada caso.",
  },
  {
    question: "Qual é o valor máximo que posso contratar?",
    answer:
      "O valor máximo depende da sua margem consignável disponível, que é limitada a 35% do seu benefício líquido (30% para empréstimo + 5% para cartão consignado). Nossa equipe fará uma análise gratuita para identificar o valor disponível para você.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-white">
      <div className="container">
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left: Title */}
          <div className="lg:col-span-2 animate-fade-up lg:sticky lg:top-28">
            <p
              className="text-[oklch(0.72_0.12_75)] text-sm font-bold uppercase tracking-widest mb-3"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Tire suas Dúvidas
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[oklch(0.20_0.06_255)] mb-6 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Dúvidas{" "}
              <span className="text-[oklch(0.72_0.12_75)] italic">Frequentes</span>
            </h2>
            <div className="gold-line mb-6" />
            <p
              className="text-[oklch(0.52_0.02_255)] leading-relaxed mb-8"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Não encontrou a resposta que procurava? Nossa equipe está disponível
              para tirar todas as suas dúvidas pelo WhatsApp.
            </p>
            <a
              href="https://wa.me/554392001-8318"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#1da851] text-white font-bold px-6 py-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg text-sm"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Falar com Especialista
            </a>
          </div>

          {/* Right: Accordion */}
          <div className="lg:col-span-3 space-y-3 animate-fade-up">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                  openIndex === index
                    ? "border-[oklch(0.72_0.12_75/0.5)] shadow-md"
                    : "border-[oklch(0.90_0.005_255)] hover:border-[oklch(0.72_0.12_75/0.3)]"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span
                    className={`font-semibold text-sm pr-4 ${
                      openIndex === index
                        ? "text-[oklch(0.20_0.06_255)]"
                        : "text-[oklch(0.30_0.02_255)]"
                    }`}
                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                      openIndex === index
                        ? "bg-[oklch(0.72_0.12_75)] text-[oklch(0.15_0.02_255)]"
                        : "bg-[oklch(0.95_0.005_255)] text-[oklch(0.52_0.02_255)]"
                    }`}
                  >
                    {openIndex === index ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </button>
                {openIndex === index && (
                  <div className="px-5 pb-5">
                    <p
                      className="text-[oklch(0.45_0.02_255)] text-sm leading-relaxed"
                      style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                    >
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
