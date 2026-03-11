/**
 * CtaSection — Legacy Solutions
 * Design: Navy/gold CTA with background image
 */

const CTA_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663426218797/oHkLS4P6mPAtoqrVviuXjo/cta-bg-e2ymAy7cJJXdK6BpdQfDr6.webp";

export default function CtaSection() {
  return (
    <section
      className="relative py-24 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img src={CTA_BG} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[oklch(0.15_0.05_255/0.85)]" />
      </div>

      {/* Gold decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[oklch(0.72_0.12_75)] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[oklch(0.72_0.12_75)] to-transparent" />

      <div className="container relative z-10 text-center">
        <div className="max-w-3xl mx-auto animate-fade-up">
          <p
            className="text-[oklch(0.72_0.12_75)] text-sm font-bold uppercase tracking-widest mb-4"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Pronto para começar?
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Solicite seu Crédito Consignado{" "}
            <span className="text-[oklch(0.72_0.12_75)] italic">Agora Mesmo</span>
          </h2>
          <p
            className="text-white/70 text-lg mb-10 leading-relaxed"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Nossa equipe está pronta para te atender agora. Simulação gratuita,
            sem compromisso e sem consulta ao SPC/Serasa.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/554392001-8318"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1da851] text-white font-bold px-10 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-base"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Falar no WhatsApp Agora
            </a>
            <a
              href="tel:+554392001-8318"
              className="inline-flex items-center justify-center gap-3 border-2 border-white/30 hover:border-[oklch(0.72_0.12_75)] text-white hover:text-[oklch(0.72_0.12_75)] font-bold px-10 py-4 rounded-xl transition-all duration-300 text-base"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.15a16 16 0 006.94 6.94l1.52-1.52a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
              (43) 92001-8318
            </a>
          </div>

          <p
            className="text-white/50 text-sm mt-6"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Atendimento de Segunda a Sexta, das 08h às 18h
          </p>
        </div>
      </div>
    </section>
  );
}
